"use strict";

import { arrayUtilities } from "necessary";

import NonTerminalNode from "../../node/nonTerminal";

const { first } = arrayUtilities;

export default class NonTerminalPartBNFNode extends NonTerminalNode {
  generatePart(precedenceMap) {
    const childNodes = this.getChildNodes(),
          firstChildNode = first(childNodes),
          bnfNode = firstChildNode,  ///
          part = bnfNode.generatePart(precedenceMap);

    return part;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(NonTerminalPartBNFNode, ruleName, childNodes, precedence, opacity); }
}
