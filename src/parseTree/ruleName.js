"use strict";

import { stringUtilities } from "necessary";

import VerticalBranchParseTree from "./verticalBranch";

import { stringFromStringNonTermionalNodeAndTokens } from "../utilities/parseTree";

const { strlen } = stringUtilities;

export default class RuleNameParseTree extends VerticalBranchParseTree {
  static fromNonTerminalNodeAndTokens(nonTerminalNode, tokens) {
    const opacity = nonTerminalNode.getOpacity(),
          ruleName = nonTerminalNode.getRuleName();

    let string;

    string = (opacity !== null) ?
               `${ruleName}${opacity}` :
                  ruleName; ///

    string = stringFromStringNonTermionalNodeAndTokens(string, nonTerminalNode, tokens);

    const stringLength = strlen(string),
          verticalBranchParseTreeWidth = stringLength, ///
          verticalBranchParseTree = VerticalBranchParseTree.fromWidth(verticalBranchParseTreeWidth),
          verticalBranchPosition = verticalBranchParseTree.getVerticalBranchPosition(),
          ruleNameParseTree = VerticalBranchParseTree.fromStringAndVerticalBranchPosition(RuleNameParseTree, string, verticalBranchPosition);

    ruleNameParseTree.appendToTop(verticalBranchParseTree);

    return ruleNameParseTree;
  }
}
