"use strict";

import { EMPTY_STRING } from "./constants";

export default class Precedence {
  constructor(name, strength, associativity, intervening, isolated) {
    this.name = name;
    this.strength = strength;
    this.associativity = associativity;
    this.intervening = intervening;
    this.isolated = isolated;
  }

  getName() {
    return this.name;
  }

  getStrength() {
    return this.strength;
  }

  getAssociativity() {
    return this.associativity;
  }

  isIntervening() {
    return this.intervening;
  }

  isIsolated() {
    return this.isolated;
  }

  isIntermediate() {
    const intermediate = ((this.strength === null) && (this.associativity === null) && (this.intervening === null));

    return intermediate;
  }

  compare(precedence, first, last) {
    let compares;

    const intervening = precedence.isIntervening();

    if (intervening) {
      compares = false;
    } else {
      const strength = precedence.getStrength(),
            associativity = precedence.getAssociativity();

      if (false) {
        ///
      } else if (first) {
        compares = (associativity < 0) ?
                     (this.strength >= strength) :
                       (this.strength > strength);
      } else if (last) {
        compares = (associativity < 0) ?
                     (this.strength > strength) :
                       (this.strength >= strength);
      } else {
        compares = (this.strength >= strength);
      }
    }

    return compares;
  }

  match(precedence) {
    const strength = precedence.getStrength(),
          associativity = precedence.getAssociativity(),
          intervening = precedence.isIntervening(),
          isolated = precedence.isIsolated(),
          matches = ((this.strength === strength)
                  && (this.associativity === associativity)
                  && (this.intervening === intervening)
                  && (this.isolated === isolated));

    return matches;
  }

  isolate() {
    const name = this.name,
          strength = this.strength,
          associativity = this.associativity,
          intervening = this.intervening,
          isolated = true,
          precedence = new Precedence(name, strength, associativity, intervening, isolated);

    return precedence;
  }

  asString() {
    const string = ` - ${this.name}`;

    return string;
  }

  static fromIsolated(isolated) {
    const name = null,
          strength = null,
          associativity = null,
          intervening = null,
          precedence = new Precedence(name, strength, associativity, intervening, isolated);

    return precedence;
  }

  static fromIntervening(intervening) {
    const name = EMPTY_STRING,
          strength = null,
          associativity = null,
          isolated = false,
          precedence = new Precedence(name, strength, associativity, intervening, isolated);

    return precedence;
  }

  static fromNameAndNumber(name, number) {
    const strength = Math.abs(number),
          associativity = Math.sign(number),
          intervening = false,
          isolated = false,
          precedence = new Precedence(name, strength, associativity, intervening, isolated);

    return precedence;
  }
}

export function matchPrecedence(precedenceA, precedenceB) {
  let precedenceMatches;

  if ((precedenceA === null) && (precedenceB === null)) {
    precedenceMatches = true;
  } else if ((precedenceA === null) || (precedenceB === null)) {
    precedenceMatches = false;
  } else {
    const matches = precedenceA.match(precedenceB);

    precedenceMatches = matches;  ///
  }

  return precedenceMatches;
}

const isolated = true,
      intervening = true;

export const isolatingPrecedence = Precedence.fromIsolated(isolated);

export const interveningPrecedence = Precedence.fromIntervening(intervening);
