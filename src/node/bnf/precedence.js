"use strict";

import { arrayUtilities } from "necessary";

import Precedence from "../../precedence";
import NonTerminalNode from "../../node/nonTerminal";

import { interveningPrecedence } from "../../precedence";
import { NON_INTERVENING_MULTIPLICITY } from "../../constants";

const { second } = arrayUtilities;

export default class PrecedenceBNFNode extends NonTerminalNode {
  generatePrecedence(precedenceMap) {
    let precedence = interveningPrecedence; ///

    const multiplicity = this.getMultiplicity();

    if (multiplicity === NON_INTERVENING_MULTIPLICITY) {
      const childNodes = this.getChildNodes(),
            secondChildNode = second(childNodes),
            terminalNode = secondChildNode,  ///
            content = terminalNode.getContent(),
            name = content, ///
            number = precedenceMap[name] || null;

      if (number === null) {
        throw new Error(`There is no precedence given the '${name}' name.`);
      }

      precedence = Precedence.fromNameAndNumber(name, number);
    }

    return precedence;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(PrecedenceBNFNode, ruleName, childNodes, precedence, opacity); }
}
