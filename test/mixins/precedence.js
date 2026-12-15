"use strict";

const { testUtilities } = require("../../lib"); ///

const { nodeQuery } = require("../helpers/query/utilities/query");

const { compareParseTreeStrings, nodeFromBNFTokensAndPrecedenceMap, tokensFromEntriesAndContent } = testUtilities;

describe("Precedencemixins", () => {
  const entries = [
    {
      "unassigned": "^[^\\s]"
    }
  ];

  describe("a directly recursive grammar", () => {
    const bnf = `
          
           S  ::= ( T1 ... "." ) ;
            
           T1 ::= T2 "+" T2 - PLUS
            
                | T2 "^" T2 - POWER
            
                | /[a-z0-9]/
                
                ;
                  
           T2 ::= T3 "+" T3 - PLUS
            
                | T3 "^" T3 - POWER
            
                | /[a-z0-9]/
                
                ;
                  
           T3 ::= /[a-z0-9]/ ;
            
          `,
          content = "x ^ y + z.",
          precedenceMap = {
            PLUS: -10,
            POWER: 20
          };

    let node,
        tokens;

    before(() => {
      tokens = tokensFromEntriesAndContent(entries, content);

      node = nodeFromBNFTokensAndPrecedenceMap(bnf, tokens, precedenceMap);
    });

    it("creates the requisite parse tree", () => {
      const parseTree = node.asParseTree(tokens),
            parseTreeString = parseTree.asString();

      assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                                                                        
                                                                                            |                                  
                                                                                          S [0]                                
                                                                                            |                                  
                                                                   ---------------------------------------------------         
                                                                   |                                                 |         
                                                             T1 [0] (-10)                                   "."[unassigned] [0]
                                                                   |                                                           
                                     -------------------------------------------------------------                             
                                     |                                       |                   |                             
                                T2 [0] (20)                         "+"[unassigned] [0]       T2 [0]                           
                                     |                                                           |                             
                 -----------------------------------------                              "z"[unassigned] [0]                    
                 |                   |                   |                                                                     
              T3 [0]        "^"[unassigned] [0]       T3 [0]                                                                   
                 |                                       |                                                                     
        "x"[unassigned] [0]                     "y"[unassigned] [0]                                                            
  
     `));
    });

    let S,
        T1,
        T2,
        T3;

    before(() => {
      const T1Query = nodeQuery("/S/T1"),
            T2Query = nodeQuery("/S/T1/T2[0]"),
            T3Query = nodeQuery("/S/T1/T2[0]/T3[0]");

      S = node;  ///

      T1 = T1Query(S);

      T2 = T2Query(S);

      T3 = T3Query(S);
    });

    describe("isLeftLeaning", () => {
      describe("the topmost node", () => {
        it("returns true", () => {
          const leftLeaning = T1.isLeftLeaning();

          assert.isTrue(leftLeaning);
        });
      });
    });
  });

  describe("an indirectly recursive grammar", () => {
    const bnf = `
          
            S   ::= ( R ... "." ) ;
              
            R   ::= A ;
              
            A   ::= T - ;
              
            T   ::= A1 "∧" A1 - HAT
      
                  | V
      
                  ;
      
            A1 ::= T1 - ;
      
            T1  ::= A2 "∧" A2 - HAT
      
                  | V
      
                  ;
      
            A2 ::= T2 - ;
      
            T2  ::= V
      
                  ;
      
            V ::= /[A-Z]/ ;
            
          `,
          content = "P ∧ Q ∧ R.",
          precedenceMap = {
            HAT: -9
          };

    let node,
        tokens;

    before(() => {
      tokens = tokensFromEntriesAndContent(entries, content);

      node = nodeFromBNFTokensAndPrecedenceMap(bnf, tokens, precedenceMap);
    });

    it("creates the requisite parse tree", () => {
      const parseTree = node.asParseTree(tokens),
            parseTreeString = parseTree.asString();

      assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                                                        
                                                                                            |                                  
                                                                                          S [0]                                
                                                                                            |                                  
                                                                   ---------------------------------------------------         
                                                                   |                                                 |         
                                                                 R [0]                                      "."[unassigned] [0]
                                                                   |                                                           
                                                               A [0] ( )                                                       
                                                                   |                                                           
                                                              T [0] (-9)                                                       
                                                                   |                                                           
                                     -------------------------------------------------------------                             
                                     |                                       |                   |                             
                                A1 [0] ( )                          "∧"[unassigned] [0]     A1 [0] ( )                         
                                     |                                                           |                             
                                T1 [0] (-9)                                                   T1 [0]                           
                                     |                                                           |                             
                 -----------------------------------------                                     V [0]                           
                 |                   |                   |                                       |                             
            A2 [0] ( )      "∧"[unassigned] [0]     A2 [0] ( )                          "R"[unassigned] [0]                    
                 |                                       |                                                                     
              T2 [0]                                  T2 [0]                                                                   
                 |                                       |                                                                     
               V [0]                                   V [0]                                                                   
                 |                                       |                                                                     
        "P"[unassigned] [0]                     "Q"[unassigned] [0]                                                            
  
     `));
    });

    let S,
        R,
        A,
        T,
        A1,
        T1,
        V;

    before(() => {
      const RQuery = nodeQuery("/S/R"),
            AQuery = nodeQuery("/S/R/A"),
            TQuery = nodeQuery("/S/R/A/T"),
            A1Query = nodeQuery("/S/R/A/T/A1[1]"),
            T1Query = nodeQuery("/S/R/A/T/A1[1]/T1"),
            VQuery = nodeQuery("/S/R/A/T/A1[1]/T1/V");

      S = node; ///

      R = RQuery(S);

      A = AQuery(S);

      T = TQuery(S);

      A1 = A1Query(S);

      T1 = T1Query(S);

      V = VQuery(S);
    });

    describe("isSingle", () => {
      describe("a terminal node", () => {
        describe("with no parent", () => {
          it("returns false", () => {
            const terminalNodeQuery = nodeQuery("/S/R/A/T/A1/T1/V/@unassigned"),
                  terminalNode = terminalNodeQuery(S).clone(),  ///
                  single = terminalNode.isSingle();

            assert.isFalse(single);
          });
        });

        describe("with a parent", () => {
          describe("and no siblings", () => {
            it("returns true", () => {
              const terminalNodeQuery = nodeQuery("/S/R/A/T/A1/T1/V/@unassigned"),
                    terminalNode = terminalNodeQuery(S),
                    single = terminalNode.isSingle();

              assert.isTrue(single);
            });
          });

          describe("and siblings", () => {
            it("returns false", () => {
              const terminalNodeQuery = nodeQuery("/S/R/A/T/@unassigned"),
                    terminalNode = terminalNodeQuery(S),
                    single = terminalNode.isSingle();

              assert.isFalse(single);
            });
          });
        });
      });

      describe("a non-terminal node", () => {
        describe("with no parent", () => {
          it("returns true", () => {
            const VV = V.clone(),  ///
                  single = VV.isSingle();

            assert.isTrue(single);
          });
        });

        describe("with a parent", () => {
          describe("and no siblings", () => {
            it("returns true", () => {
              const single = V.isSingle();

              assert.isTrue(single);
            });
          });

          describe("and siblings", () => {
            it("returns false", () => {
              const single = A1.isSingle();

              assert.isFalse(single);
            });
          });
        });
      });
    });

    describe("isSingular", () => {
      describe("a terminal node", () => {
        it("returns false", () => {
          const terminalNodeQuery = nodeQuery("/S/R/A/T/A1/T1/V/@unassigned"),
                terminalNode = terminalNodeQuery(S),
                singular = terminalNode.isSingular();

          assert.isFalse(singular);
        });
      });

      describe("a non-terminal node", () => {
        describe("with one child", () => {
          it("returns true", () => {
            const singular = V.isSingular();

            assert.isTrue(singular);
          });
        });

        describe("with more than one child", () => {
          it("returns false", () => {
            const singular = T.isSingular();

            assert.isFalse(singular);
          });
        });
      });
    });

    describe("isIntervening", () => {
      describe("a terminal node", () => {
        it("returns false", () => {
          const terminalNodeQuery = nodeQuery("/S/R/A/T/A1/T1/V/@unassigned"),
                terminalNode = terminalNodeQuery(S),
                intervening = terminalNode.isIntervening();

          assert.isFalse(intervening);
        });
      });

      describe("a non-terminal node", () => {
        describe("with null precedence", () => {
          it("returns false", () => {
            const intervening = V.isIntervening();

            assert.isFalse(intervening);
          });
        });

        describe("with an intervening precedence", () => {
          it("returns true", () => {
            const intervening = A1.isIntervening();

            assert.isTrue(intervening);
          });
        });

        describe("with an non-intervening precedence", () => {
          it("returns false", () => {
            const intervening = T1.isIntervening();

            assert.isFalse(intervening);
          });
        });
      });
    });

    describe("isRewritable", () => {
      describe("a terminal node", () => {
        it("returns false", () => {
          const terminalNodeQuery = nodeQuery("/S/R/A/T/A1/T1/V/@unassigned"),
                terminalNode = terminalNodeQuery(S),
                rewritable = terminalNode.isRewritable();

          assert.isFalse(rewritable);
        });
      });

      describe("a non-terminal node", () => {
        describe("with null precedence", () => {
          it("returns false", () => {
            const rewritable = V.isRewritable();

            assert.isFalse(rewritable);
          });
        });

        describe("with an intervening precedence", () => {
          it("returns false", () => {
            const rewritable = A.isRewritable();

            assert.isFalse(rewritable);
          });
        });

        describe("with a non-intervening precedence", () => {
          it("returns true", () => {
            const rewritable = T.isRewritable();

            assert.isTrue(rewritable);
          });
        });
      });
    });

    describe("retrieveRightLeaningNode", () => {
      describe("an extremal ascendant node ", () => {
        it("returns the right extremal descendant node", () => {
          const rightLeaningNode = T.retrieveRightLeaningNode();

          assert.equal(rightLeaningNode, T1);
        });
      });

      describe("an extremal descendant node ", () => {
        it("returns the right extremal descendant node", () => {
          const rightLeaningNode = T.retrieveRightLeaningNode();

          assert.equal(rightLeaningNode, T1);
        });
      });
    });

    describe("retrieveLeftLeaningNode", () => {
      let T1;

      before(() => {
        const T1Query = nodeQuery("/S/R/A/T/A1[0]/T1");

        T1 = T1Query(S);
      });

      describe("an extremal descendant node ", () => {
        it("returns the left extremal descendant node", () => {
          const leftLeaningNode = T.retrieveLeftLeaningNode();

          assert.equal(leftLeaningNode, T1);
        });
      });
    });
  });
});
