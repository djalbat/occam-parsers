"use strict";

import { specialSymbols } from "occam-lexers";
import { stringUtilities } from "necessary";

import VerticalBranchParseTree from "./verticalBranch";

const { strlen } = stringUtilities,
      { noWhitespace } = specialSymbols;

export default class NoWhitespaceNodeParseTree extends VerticalBranchParseTree {
  static fromNothing() {
    const string = noWhitespace, ///
          stringLength = strlen(string),
          verticalBranchParseTreeWidth = stringLength, ///
          verticalBranchParseTree = VerticalBranchParseTree.fromWidth(verticalBranchParseTreeWidth),
          verticalBranchPosition = verticalBranchParseTree.getVerticalBranchPosition(),
          terminalNodeParseTree = VerticalBranchParseTree.fromStringAndVerticalBranchPosition(NoWhitespaceNodeParseTree, string, verticalBranchPosition);

    terminalNodeParseTree.appendToTop(verticalBranchParseTree);

    const noWhitespaceNodeParseTree = terminalNodeParseTree; ///

    return noWhitespaceNodeParseTree;
  }
}
