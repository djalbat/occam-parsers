"use strict";

import { arrayUtilities } from "necessary";

import NonTerminalNode from "../../node/nonTerminal";
import OptionalPartPart from "../../part/nonTerminal/optionalPart";
import OneOrMorePartsPart from "../../part/nonTerminal/oneOrMoreParts";
import ZeroOrMorePartsPart from "../../part/nonTerminal/zeroOrMoreParts";

import { isBNFNodeQuantifierBNFNode, ruleNameFromQuantifierBNFNode } from "../../utilities/bnf";
import { OPTIONAL_QUANTIFIER_RULE_NAME, ONE_OR_MORE_QUANTIFIER_RULE_NAME, ZERO_OR_MORE_QUANTIFIER_RULE_NAME } from "../../ruleNames";

const { last } = arrayUtilities;

export default class PartBNFNode extends NonTerminalNode {
  generatePart(precedenceMap) {
    const childNodes = this.getChildNodes(),
          bufNodes = childNodes.slice(),
          part = partFromBNFNodes(bufNodes, precedenceMap);

    return part;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(PartBNFNode, ruleName, childNodes, precedence, opacity); }
}

function partFromBNFNodes(bufNodes, precedenceMap) {
  let part;

  const bnfNodesLength = bufNodes.length;

  if (bnfNodesLength === 1) {
    const bufNode = bufNodes.pop();

    part = bufNode.generatePart(precedenceMap);
  } else {
    const lastBNFNodeQuantifierNode = isLastNodeQuantifierNode(bufNodes);

    if (lastBNFNodeQuantifierNode) {
      const bnfNode = bufNodes.pop(),
            quantifierBNFNode = bnfNode;  ///

      part = partFromBNFNodes(bufNodes, precedenceMap);

      const ruleName = ruleNameFromQuantifierBNFNode(quantifierBNFNode),
            collectionOfPartsPart = collectionOfPartsPartFromPartAndRuleName(part, ruleName, precedenceMap);

      part = collectionOfPartsPart; ///
    } else {
      bufNodes.shift();

      part = partFromBNFNodes(bufNodes, precedenceMap);
    }
  }

  return part;
}

function isLastNodeQuantifierNode(bufNodes) {
  const lastBNFNode = last(bufNodes),
        lastBNFNodeQuantifierNode = isBNFNodeQuantifierBNFNode(lastBNFNode);

  return lastBNFNodeQuantifierNode;
}

function collectionOfPartsPartFromPartAndRuleName(part, ruleName) {
  let collectionOfPartsPart;

  switch (ruleName) {
    case OPTIONAL_QUANTIFIER_RULE_NAME :
      const optionalPartPart = OptionalPartPart.fromPart(part);

      collectionOfPartsPart = optionalPartPart; ///
      break;

    case ONE_OR_MORE_QUANTIFIER_RULE_NAME :
      const oneOrMorePartsPart = OneOrMorePartsPart.fromPart(part);

      collectionOfPartsPart = oneOrMorePartsPart; ///
      break;

    case ZERO_OR_MORE_QUANTIFIER_RULE_NAME :
      const zeroOrMorePartsPart = ZeroOrMorePartsPart.fromPart(part);

      collectionOfPartsPart = zeroOrMorePartsPart;  ///
      break;
  }

  return collectionOfPartsPart;
}
