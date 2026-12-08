"use strict";

import { arrayUtilities } from "necessary";

import { QUANTIFIER_RULE_NAME } from "../ruleNames";

const { first } = arrayUtilities;

export function isBNFNodeQuantifierBNFNode(bnfNode) {
  let bnfNodeQuantifierNode = false;

  const bnfNodeNonTerminalNode = bnfNode.isNonTerminalNode();

  if (bnfNodeNonTerminalNode) {
    const nonTerminalNode = bnfNode, ///
          ruleName = nonTerminalNode.getRuleName(),
          ruleNameQuantifierRuleName = (ruleName === QUANTIFIER_RULE_NAME);

    bnfNodeQuantifierNode = ruleNameQuantifierRuleName;  ///
  }

  return bnfNodeQuantifierNode;
}

export function ruleNameFromQuantifierBNFNode(quantifierBNFNode) {
  let nonTerminalNode;

  nonTerminalNode = quantifierBNFNode; ///

  const childNodes = nonTerminalNode.getChildNodes(),
        firstChildNode = first(childNodes);

  nonTerminalNode = firstChildNode;  ///

  const ruleName = nonTerminalNode.getRuleName();

  return ruleName;
}
