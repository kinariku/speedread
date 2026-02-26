(() => {
  "use strict";

  const JP_TOKEN_PATTERN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+|[A-Za-z0-9]+|[、。．，！？!?]|[^\s]/gu;
  const PUNCTUATION_PATTERN = /^[、。．，！？!?]$/;

  class HeuristicBudouXParser {
    constructor() {
      this.segmenter =
        typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
          ? new Intl.Segmenter("ja", { granularity: "word" })
          : null;
      this.targetLength = 6;
      this.maxLength = 10;
      this.boundaryParticles = new Set([
        "は",
        "が",
        "を",
        "に",
        "へ",
        "で",
        "と",
        "や",
        "の",
        "も",
        "から",
        "まで",
        "より",
        "って",
        "ので",
        "ため",
        "なら",
      ]);
    }

    parse(input) {
      const text = this.normalize(input);
      if (!text) {
        return [];
      }

      const tokens = this.tokenize(text);
      return this.groupTokens(tokens);
    }

    normalize(text) {
      return String(text || "")
        .replace(/\s+/g, " ")
        .replace(/\s+([、。！？])/g, "$1")
        .trim();
    }

    tokenize(text) {
      if (this.segmenter) {
        const segments = [];
        for (const { segment } of this.segmenter.segment(text)) {
          const matched = segment.match(JP_TOKEN_PATTERN);
          if (matched) {
            segments.push(...matched);
          }
        }
        if (segments.length > 0) {
          return segments;
        }
      }

      return text.match(JP_TOKEN_PATTERN) || [];
    }

    groupTokens(tokens) {
      const chunks = [];
      let current = "";

      const flush = () => {
        if (current) {
          chunks.push(current);
          current = "";
        }
      };

      for (const rawToken of tokens) {
        const token = rawToken.trim();
        if (!token) {
          continue;
        }

        if (PUNCTUATION_PATTERN.test(token)) {
          if (current) {
            current += token;
            flush();
          } else if (chunks.length > 0) {
            chunks[chunks.length - 1] += token;
          } else {
            chunks.push(token);
          }
          continue;
        }

        if (token.length > this.maxLength) {
          flush();
          chunks.push(...this.splitLongToken(token));
          continue;
        }

        const needsSpace = /[A-Za-z0-9]$/.test(current) && /^[A-Za-z0-9]/.test(token);
        const mergedLength = current.length + token.length + (needsSpace ? 1 : 0);

        if (!current) {
          current = token;
          continue;
        }

        if (mergedLength <= this.targetLength) {
          current += needsSpace ? ` ${token}` : token;
          if (this.boundaryParticles.has(token)) {
            flush();
          }
          continue;
        }

        flush();
        current = token;

        if (this.boundaryParticles.has(token)) {
          flush();
        }
      }

      flush();
      return chunks;
    }

    splitLongToken(token) {
      const chars = Array.from(token);
      const output = [];
      let current = "";

      for (const ch of chars) {
        current += ch;
        if (current.length >= this.targetLength) {
          output.push(current);
          current = "";
        }
      }

      if (current) {
        output.push(current);
      }

      return output;
    }
  }

  function createParser() {
    return new HeuristicBudouXParser();
  }

  window.BudouXJa = {
    createParser,
  };
})();
