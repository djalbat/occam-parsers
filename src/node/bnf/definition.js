"use strict";

import Definition from "../../definition";
import NonTerminalNode from "../../node/nonTerminal";

import { PART_RULE_NAME, PRECEDENCE_RULE_NAME } from "../../ruleNames";
import { nodeFromChildNodesAndRuleName, nodesFromChildNodesAndRuleName } from "../../utilities/node";

export default class DefinitionBNFNode extends NonTerminalNode {
  generateDefinition(precedenceMap) {
    let ruleName;

    const childNodes = this.getChildNodes();

    ruleName = PART_RULE_NAME;

    const partBNFNodes = nodesFromChildNodesAndRuleName(childNodes, ruleName);

    ruleName = PRECEDENCE_RULE_NAME;

    const precedenceBNFNode = nodeFromChildNodesAndRuleName(childNodes, ruleName),
          parts = partBNFNodes.map((partBNFNode) => {
            const part = partBNFNode.generatePart(precedenceMap);
  
            return part;
          }),
          precedence = (precedenceBNFNode === null) ?
                          null :
                            precedenceBNFNode.generatePrecedence(precedenceMap),
          definition = Definition.fromPartsAndPrecedence(parts, precedence);

    return definition;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(DefinitionBNFNode, ruleName, childNodes, precedence, opacity); }
}
