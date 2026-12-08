"use strict";

import PartChoice from "../../partChoice";
import NonTerminalNode from "../../node/nonTerminal";

import { nodeFromChildNodesAndRuleName } from "../../utilities/node";
import { PART_RULE_NAME, PRECEDENCE_RULE_NAME } from "../../ruleNames";

export default class PartChoiceBNFNode extends NonTerminalNode {
  generatePartChoice(precedenceMap) {
    let ruleName;

    const childNodes = this.getChildNodes();

    ruleName = PART_RULE_NAME;

    const partBNFNode = nodeFromChildNodesAndRuleName(childNodes, ruleName);

    ruleName = PRECEDENCE_RULE_NAME;

    const precedenceBNFNode = nodeFromChildNodesAndRuleName(childNodes, ruleName);

    const part = partBNFNode.generatePart(precedenceMap),
          precedence = (precedenceBNFNode === null) ?
                          null :
                            precedenceBNFNode.generatePrecedence(precedenceMap),
          definition = PartChoice.fromPartAndPrecedence(part, precedence);

    return definition;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(PartChoiceBNFNode, ruleName, childNodes, precedence, opacity); }
}
