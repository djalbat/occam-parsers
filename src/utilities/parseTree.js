"use strict";

import { EMPTY_STRING, MINUS_CHARACTER, SPACE_CHARACTER } from "../constants";

export function stringFromStringNonTermionalNodeAndTokens(string, nonTerminalNode, tokens) {
  const lineIndexes = lineIndexesFromNonTerminalNodeAndTokens(nonTerminalNode, tokens),
        precedenceString = precedenceStringFromNonTerminalNode(nonTerminalNode);

  string = `${string}${lineIndexes}${precedenceString}`;

  return string;
}

export function stringFromStringTerminalNodeAndTokens(string, terminalNode, tokens) {
  const node = terminalNode,  ///
        lineIndex = lineIndexFromTerminalNodeAndTokens(terminalNode, tokens);

  string = `${string}${lineIndex}`;

  return string;
}

function lineIndexesFromNonTerminalNodeAndTokens(nonTerminalNode, tokens) {
  let lineIndexes;

  const firstSignificantTokenIndex = nonTerminalNode.getFirstSignificantTokenIndex(tokens),
        lastSignificantTokenIndex = nonTerminalNode.getLastSignificantTokenIndex(tokens),
        firstLineIndex = lineIndexFromTokenIndexAndTokens(firstSignificantTokenIndex, tokens),
        lastLineIndex = lineIndexFromTokenIndexAndTokens(lastSignificantTokenIndex, tokens);

  if (firstLineIndex === lastLineIndex) {
    const lineIndex = firstLineIndex; ///

    if (lineIndex === null) {
      lineIndexes = EMPTY_STRING;
    } else {
      lineIndexes = ` [${lineIndex}]`;
    }
  } else {
    if (false) {
      ///
    } else if (firstLineIndex === null) {
      lineIndexes = ` [${lastLineIndex}]`;
    } else if (lastLineIndex === null) {
      lineIndexes = ` [${firstLineIndex}]`;
    } else {
      lineIndexes = ` [${firstLineIndex}-${lastLineIndex}]`
    }
  }

  return lineIndexes;
}

function lineIndexFromTerminalNodeAndTokens(terminalNode, tokens) {
  let lineIndex;

  const significantTokenIndex = terminalNode.getSignificantTokenIndex(tokens);

  lineIndex = lineIndexFromTokenIndexAndTokens(significantTokenIndex, tokens);

  if (lineIndex === null) {
    lineIndex = EMPTY_STRING;
  } else {
    lineIndex = ` [${lineIndex}]`;
  }

  return lineIndex;
}

function lineIndexFromTokenIndexAndTokens(tokenIndex, tokens) {
  let lineIndex = null;

  if (tokenIndex !== null) {
    lineIndex = 0;

    const start = 0,
          end = tokenIndex;

    tokens = tokens.slice(start, end);  ///

    tokens.forEach((token) => {
      const tokenEndOfLineToken = token.isEndOfLineToken();

      if (tokenEndOfLineToken) {
        lineIndex++;
      }
    });
  }

  return lineIndex;
}

function precedenceStringFromNonTerminalNode(nonTerminalNode) {
  let precedenceString;

  const precedence = nonTerminalNode.getPrecedence();

  if (precedence === null) {
    precedenceString = EMPTY_STRING;
  } else {
    const isolated = precedence.isIsolated(),
          strength = precedence.getStrength(),
          intervening = precedence.isIntervening(),
          associativity = precedence.getAssociativity();

    if (intervening) {
      precedenceString = SPACE_CHARACTER;
    } else if ((strength === null) || (associativity === null)) {
      precedenceString = EMPTY_STRING;
    } else {
      const sign = (associativity < 0) ?
                     MINUS_CHARACTER :
                       EMPTY_STRING;

      precedenceString = `${sign}${strength}`;
    }

    precedenceString = (isolated) ?
                        `((${precedenceString}))` : ///
                          `(${precedenceString})`; ///

    precedenceString = ` ${precedenceString}`; ///
  }

  return precedenceString;
}
