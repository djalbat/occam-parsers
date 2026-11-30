"use strict";

import { specialSymbols } from "occam-lexers";
import { stringUtilities } from "necessary";

import VerticalBranchParseTree from "../parseTree/verticalBranch";

const { strlen } = stringUtilities,
      { epsilon } = specialSymbols;

class EpsilonNodeParseTree extends VerticalBranchParseTree {
  static fromNothing() {
    const string = epsilon, ///
          stringLength = strlen(string),
          verticalBranchParseTreeWidth = stringLength, ///
          verticalBranchParseTree = VerticalBranchParseTree.fromWidth(verticalBranchParseTreeWidth),
          verticalBranchPosition = verticalBranchParseTree.getVerticalBranchPosition(),
          terminalNodeParseTree = VerticalBranchParseTree.fromStringAndVerticalBranchPosition(EpsilonNodeParseTree, string, verticalBranchPosition);

    terminalNodeParseTree.appendToTop(verticalBranchParseTree);

    const epsilonNodeParseTree = terminalNodeParseTree; ///

    return epsilonNodeParseTree;
  }
}

module.exports = EpsilonNodeParseTree;