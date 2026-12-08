"use strict";

import NonTerminalNode from "../../node/nonTerminal";

import { DEFINITION_RULE_NAME } from "../../ruleNames";
import { nodesFromChildNodesAndRuleName } from "../../utilities/node";

export default class DefinitionsBNFNode extends NonTerminalNode {
  generateDefinitions(precedenceMap) {
    const ruleName = DEFINITION_RULE_NAME,
          childNodes = this.getChildNodes(),
          definitionBNFNodes = nodesFromChildNodesAndRuleName(childNodes, ruleName),
          definitions = definitionBNFNodes.map((definitionBNFNode) => {
            const definition = definitionBNFNode.generateDefinition(precedenceMap);
            
            return definition;
          });
    
    return definitions;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(DefinitionsBNFNode, ruleName, childNodes, precedence, opacity); }
}
