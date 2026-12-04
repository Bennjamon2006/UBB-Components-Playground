import { useState, useRef, useEffect, useCallback } from "react";
import type { ReactNode } from "react";

import StylesheetsContext from "./StylesheetsContext";
import type { Stylesheet } from "../../types/Stylesheet";
import stylesService from "../../services/stylesService";

interface StylesheetsProviderProps {
  children: ReactNode;
}

type StylesheetsCache = Map<string, Stylesheet>;
type PendingStylesheets = Map<string, Promise<Stylesheet | null>>;

export default function StylesheetsProvider({
  children,
}: StylesheetsProviderProps) {
  const [stylesheets, setStylesheets] = useState<Stylesheet[]>([]);
  const [activeStylesheets, setActiveStylesheets] = useState<string[]>([]);

  const stylesheetsCacheRef = useRef<StylesheetsCache>(new Map());
  const pendingStylesheetsRef = useRef<PendingStylesheets>(new Map());

  const toggleStylesheet = useCallback((stylesheetName: string) => {
    setActiveStylesheets((current) =>
      current.includes(stylesheetName)
        ? current.filter((item) => item !== stylesheetName)
        : [...current, stylesheetName],
    );
  }, []);

  const isStylesheetActive = useCallback(
    (stylesheetName: string) => {
      return activeStylesheets.includes(stylesheetName);
    },
    [activeStylesheets],
  );

  const resolveStylesheet = useCallback(
    (stylesheetName: string): Promise<Stylesheet | null> => {
      const cachedStylesheet = stylesheetsCacheRef.current.get(stylesheetName);

      if (cachedStylesheet) {
        return Promise.resolve(cachedStylesheet);
      }

      const pendingRequest = pendingStylesheetsRef.current.get(stylesheetName);

      if (pendingRequest) {
        return pendingRequest;
      }

      const request = Promise.resolve()
        .then(() => stylesService.getStyleSheet(stylesheetName))
        .then((stylesheet) => {
          if (stylesheet) {
            stylesheetsCacheRef.current.set(stylesheetName, stylesheet);
          }

          return stylesheet;
        })
        .finally(() => {
          pendingStylesheetsRef.current.delete(stylesheetName);
        });

      pendingStylesheetsRef.current.set(stylesheetName, request);

      return request;
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;

    const loadStylesheets = async () => {
      const results = await Promise.allSettled(
        activeStylesheets.map(resolveStylesheet),
      );

      if (cancelled) {
        return;
      }

      const loadedStylesheets = results.flatMap((result) => {
        if (result.status === "rejected") {
          console.error("Error loading stylesheet:", result.reason);
          return [];
        }

        return result.value ? [result.value] : [];
      });

      setStylesheets(loadedStylesheets);
    };

    void loadStylesheets();

    return () => {
      cancelled = true;
    };
  }, [activeStylesheets, resolveStylesheet]);

  return (
    <StylesheetsContext.Provider
      value={{
        stylesheets,
        toggleStylesheet,
        isStylesheetActive,
      }}
    >
      {children}
    </StylesheetsContext.Provider>
  );
}
