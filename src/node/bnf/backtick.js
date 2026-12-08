"use strict";

import BacktickPart from "../../part/terminal/backtick";
import NonTerminalNode from "../../node/nonTerminal";

export default class BacktickBNFNode extends NonTerminalNode {
  generatePart(precedenceMap) {
    const backtickPart = BacktickPart.fromNothing();

    return backtickPart;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(BacktickBNFNode, ruleName, childNodes, precedence, opacity); }
}
