import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const MESSAGE =
  "Move this logic into a hook under src/hooks (or src/lib/data for server components).";
const REACT = [
  "useState",
  "useReducer",
  "useEffect",
  "useLayoutEffect",
  "useInsertionEffect",
  "useMemo",
  "useCallback",
  "useRef",
  "useSyncExternalStore",
  "useImperativeHandle",
  "useTransition",
  "useOptimistic",
  "useActionState",
];
const VENDOR = [
  "src/components/atoms/{tabs,table}.tsx",
  "src/components/atoms/buttons/button.tsx",
  "src/components/atoms/cards/card.tsx",
  "src/components/atoms/chips/badge.tsx",
  "src/components/atoms/inputs/{input,label,select,textarea}.tsx",
  "src/components/atoms/popups/{alert,dialog}.tsx",
];
const restrict = (name, importNames) => ({
  name,
  importNames,
  message: MESSAGE,
});

export default defineConfig([
  globalIgnores([".next/**", "node_modules/**", "public/**", "next-env.d.ts"]),
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      "no-console": ["error", { allow: ["error", "warn"] }],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "react/no-unescaped-entities": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/refs": "off",
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",
      "react-hooks/exhaustive-deps": "off",
    },
  },
  {
    files: ["src/components/**/*.tsx", "src/app/**/*.tsx"],
    ignores: VENDOR,
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            restrict("react", REACT),
            restrict("next/navigation", [
              "useRouter",
              "usePathname",
              "useParams",
              "useSearchParams",
            ]),
            restrict("motion/react", [
              "useInView",
              "useSpring",
              "useMotionValue",
              "useMotionTemplate",
              "useTransform",
              "useReducedMotion",
              "useScroll",
            ]),
            restrict("@react-three/fiber", ["useFrame", "useThree"]),
            restrict("@tanstack/react-query", [
              "useQuery",
              "useMutation",
              "useQueryClient",
            ]),
            restrict("@tiptap/react", ["useEditor"]),
          ],
          patterns: [
            {
              group: ["@/hooks/queries/*", "@/lib/api/*", "@/lib/server/*"],
              message: MESSAGE,
            },
          ],
        },
      ],
      "no-restricted-properties": [
        "error",
        ...REACT.map((property) => ({
          object: "React",
          property,
          message: MESSAGE,
        })),
      ],
    },
  },
]);
