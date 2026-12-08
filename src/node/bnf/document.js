"use strict";

import NonTerminalNode from"../../node/nonTerminal";

import { RULE_RULE_NAME } from "../../ruleNames";
import { nodesFromChildNodesAndRuleName } from "../../utilities/node";

export default class DocumentBNFNode extends NonTerminalNode {
  generateRules(Rule, precedenceMap) {
    const ruleName = RULE_RULE_NAME,
          childNodes = this.getChildNodes(),
          ruleBNFNodes = nodesFromChildNodesAndRuleName(childNodes, ruleName),
          rules = ruleBNFNodes.map((ruleBNFNode) => {
            const rule = ruleBNFNode.generateRule(Rule, precedenceMap);
            
            return rule;
          });
    
    return rules;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(DocumentBNFNode, ruleName, childNodes, precedence, opacity); }
}
