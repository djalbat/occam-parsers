"use strict";

const { testUtilities } = require("../lib"); ///

const { nodeFromEntriesBNFAndContent } = testUtilities;

describe("Cut part", () => {
  const entries = [
    {
      "unassigned": "^[^\\s]"
    }
  ];

  describe("a linear cut", () => {
    const bnf = `
  
      C ::= "=" \` T ;
              
      T ::= A C* ;
      
      A ::= . ;
                 
    `;

    describe("content that will not parse", () => {
      const content = "=3";

      it("succeeds in parsing" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNotNull(node);
      });
    });
  });

  describe("a branching cut", () => {
    const bnf = `
  
      S ::= ( T... "." ) ;
      
      T ::= "x" "+" \` "y"
      
          | "x" "+" "z"
                   
          ;
                 
    `;

    describe("content that will not parse", () => {
      const content = "x + z.";

      it("fails to parse" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNull(node);
      });
    });
  });

  describe("a branching, nested, direct cut", () => {
    const bnf = `
    
      S  ::= ( T ... "." ) ;

      T  ::= _T ;

      _T ::= T_ T~? ;

      T_ ::= /[a-z]/ 
      
           | /[0-9]/
           
           ;

      T~ ::= <NO_WHITESPACE>_T
      
           | "^" _T
      
           | "+" \` _T
           
           ; 
    
    `;

    describe("content that will parse", () => {
      const content = "233x^4 + 2341^4 + 123x^4 + 3254x^3 + 34x^2 + 333x + 3.";

      it("parses" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNotNull(node);
      });
    });

    describe("content that will not parse", () => {
      const content = "123x^4 + 3254x^3 + 34x^2 + 333x + 3|";

      it("parses" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNull(node);
      });
    });
  });

  describe("a branching, nested, indirect cut", () => {
    const bnf = `
    
      S ::= ( R ... "." ) ;

      R ::= A "!" A 
      
          | E 
          
          ;

      E ::= A "=" A ;

      A ::= T ;

      T ::= V ( ";" \` A )? ;

      V ::= /[a-z]/ ;
    
    `;

    describe("content that will parse", () => {
      const content = "t;r = t.";

      it("parses" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNotNull(node);
      });
    });
  });

  describe("a branching entrenched cut", () => {
    const bnf = `
  
      S ::= ( R... "." ) ;

      R  ::=  "∀" \` T R
      
           |  E 
          
           ;
      
      T ::=  V ;
      
      E ::=  T "=" T ;
      
      V ::=  . ;

    `;

    describe("content that will parse", () => {
      const content = "∀n n = n.";

      it("succeeds in parsing" , () => {
        const node = nodeFromEntriesBNFAndContent(entries, bnf, content);

        assert.isNotNull(node);
      });
    });
  });
});
