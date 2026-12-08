"use strict";

import { arrayUtilities } from "necessary";

import NonTerminalNode from "../../node/nonTerminal";

import { OPACITY_MODIFIER_RULE_NAME } from "../../ruleNames";
import { nodeFromChildNodesAndRuleName } from "../../utilities/node";

const { first, secondLast } = arrayUtilities;

export default class RuleBNFNode extends NonTerminalNode {
  generateRule(Rule, precedenceMap) {
    const name = this.getName(),
          opacity = this.getOpacity(),
          definitions = this.generateDefinitions(precedenceMap),
          rule = Rule.fromNameOpacityAndDefinitions(name, opacity, definitions);

    return rule;
  }

  getOpacity() {
    let opacity = null;

    const ruleName = OPACITY_MODIFIER_RULE_NAME,
          childNodes = this.getChildNodes(),
          opacityModifierBNFNode = nodeFromChildNodesAndRuleName(childNodes, ruleName);

    if (opacityModifierBNFNode !== null) {
      opacity = opacityModifierBNFNode.getOpacity();
    }

    return opacity;
  }

  getName() {
    const childNodes = this.getChildNodes(),
          firstChildNode = first(childNodes),
          nameBNFNode = firstChildNode,  ///
          name = nameBNFNode.getName();
    
    return name;
  }
  
  generateDefinitions(precedenceMap) {
    const childNodes = this.getChildNodes(),
          secondLastChildNode = secondLast(childNodes),
          definitionsBNFNode = secondLastChildNode, ///
          definitions = definitionsBNFNode.generateDefinitions(precedenceMap);
    
    return definitions;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(RuleBNFNode, ruleName, childNodes, precedence, opacity); }
}
