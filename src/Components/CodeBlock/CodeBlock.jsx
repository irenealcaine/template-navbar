import { useContext, useMemo, useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import "./CodeBlock.css";
import { DarkModeContext } from "../../Context/darkModeContext";
import { dedent } from "../../Utils/dedent";

const CodeBlock = ({ code, language }) => {
  const { darkMode } = useContext(DarkModeContext);
  const [copied, setCopied] = useState(false);

  const normalizedCode = useMemo(() => dedent(code), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(normalizedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const theme = darkMode ? themes.vsDark : themes.vsLight;
  const highlightLanguage = language ?? "markup";

  return (
    <div className={`code-block ${darkMode ? "dark" : ""}`}>
      <div className="code-block__header">
        <span className="code-block__language">{language ?? "code"}</span>
        <button
          type="button"
          className="code-block__copy"
          onClick={handleCopy}
        >
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <Highlight theme={theme} code={normalizedCode} language={highlightLanguage}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre className="code-block__pre" style={{ ...style }}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
};

export default CodeBlock;
