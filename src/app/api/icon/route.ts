import tailwindConfig from "@/tailwind.config";
import fs from "fs";
import { NextRequest } from "next/server";
import path from "path";

// Функция для парсинга CSS переменных из globals.css
function parseCSSVariables(): Record<string, string> {
  try {
    const cssPath = path.join(process.cwd(), "src/app/globals.css");
    const cssContent = fs.readFileSync(cssPath, "utf8");

    const variables: Record<string, string> = {};

    // Регулярное выражение для поиска CSS переменных в :root
    const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/);
    if (rootMatch) {
      const rootContent = rootMatch[1];

      // Парсим каждую переменную
      const variableMatches = rootContent.matchAll(/--([^:]+):\s*([^;]+);/g);
      for (const match of variableMatches) {
        const varName = `--${match[1].trim()}`;
        const varValue = match[2].trim();
        variables[varName] = varValue;
      }
    }

    return variables;
  } catch (error) {
    console.error("Error parsing CSS variables:", error);
    return {
      "--primary": "37.6923 92.126% 50.1961%", // fallback
    };
  }
}

// Функция для получения значения CSS переменной
function getCSSVariableValue(variableName: string): string {
  const cssVariables = parseCSSVariables();
  return cssVariables[variableName] || "37.6923 92.126% 50.1961%";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const theme = searchParams.get("theme") || "light";

  // Получаем цвет из Tailwind конфига
  const primaryColorConfig = tailwindConfig.theme?.extend?.colors?.primary;

  let hslValues = "37.6923, 92.126%, 50.1961%"; // fallback

  if (typeof primaryColorConfig === "object" && primaryColorConfig.DEFAULT) {
    const configValue = primaryColorConfig.DEFAULT;
    console.log("Tailwind primary config:", configValue);

    // Парсим значение из конфига: "hsl(var(--primary))"
    const varMatch = configValue.match(/var\((--[^)]+)\)/);
    if (varMatch) {
      const variableName = varMatch[1]; // например: "--primary"
      console.log("Found CSS variable:", variableName);

      // Получаем реальное значение из CSS файла
      const rawValue = getCSSVariableValue(variableName);
      console.log("CSS variable value:", rawValue);

      // Преобразуем "37.6923 92.126% 50.1961%" в "37.6923, 92.126%, 50.1961%"
      hslValues = rawValue.replace(/\s+/g, ", ");
    }
  }

  console.log("Final HSL values:", hslValues);

  // Создаем цвета
  const primaryColor = `hsl(${hslValues})`;
  const [h, s] = hslValues.split(",");
  const lightColor = `hsl(${h}, ${s}, 65%)`;
  const darkColor = `hsl(${h}, ${s}, 35%)`;

  const svg = `
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="primaryGradient" cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%" style="stop-color:${lightColor};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${primaryColor};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${darkColor};stop-opacity:1" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="15" fill="url(#primaryGradient)" />
    </svg>
  `;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600", // Кешируем на 1 час
    },
  });
}
