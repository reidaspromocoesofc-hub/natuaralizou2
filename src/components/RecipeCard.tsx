import { useState } from "react";
import { Minus, Plus, Check } from "lucide-react";
import type { RecipeSpec } from "../data/articles";
import { scaleIngredientQuantity } from "../lib/editorial";
import { cn } from "../lib/utils";

interface RecipeCardProps {
  recipe: RecipeSpec;
  title: string;
}

export function RecipeCard({ recipe, title }: RecipeCardProps) {
  const [servings, setServings] = useState(recipe.baseServings);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const decrement = () => setServings((s) => Math.max(1, s - 1));
  const increment = () => setServings((s) => Math.min(12, s + 1));

  return (
    <section
      aria-label={`Ficha de receita: ${title}`}
      className="my-14 border border-ink/15 bg-paper-soft/55 p-6 sm:p-9"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-honey">Caderno de Preparo</p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
            {recipe.method} · {recipe.yieldLabel}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-light">Porções</span>
          <div className="flex items-center border border-ink/20 bg-paper">
            <button
              type="button"
              onClick={decrement}
              disabled={servings <= 1}
              aria-label="Diminuir porções"
              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-paper-soft disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              data-testid="recipe-servings"
              className="min-w-[5rem] px-2 text-center font-mono text-sm tabular-nums text-ink"
            >
              {servings} {recipe.servingLabel}
            </span>
            <button
              type="button"
              onClick={increment}
              disabled={servings >= 12}
              aria-label="Aumentar porções"
              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-paper-soft disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Technical strip */}
      <dl className="grid grid-cols-1 gap-4 border-b border-ink/10 py-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-ink-light">Método</dt>
          <dd className="mt-0.5 font-medium text-ink">{recipe.method}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-light">Temperatura</dt>
          <dd className="mt-0.5 font-mono text-xs sm:text-sm tabular-nums text-ink">
            {recipe.temperature}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-light">Tempo</dt>
          <dd className="mt-0.5 font-mono text-xs sm:text-sm tabular-nums text-ink">
            {recipe.duration}
          </dd>
        </div>
      </dl>

      {/* Ingredients */}
      <div className="mt-7">
        <h3 className="font-serif text-xl font-medium text-ink">Ingredientes</h3>
        <ul className="mt-4 divide-y divide-ink/10">
          {recipe.ingredients.map((ing, idx) => {
            const isChecked = checkedIngredients.includes(idx);
            const scaled =
              ing.amount !== undefined
                ? scaleIngredientQuantity(ing.amount, recipe.baseServings, servings)
                : null;
            return (
              <li key={ing.item} className="py-2.5">
                <button
                  type="button"
                  onClick={() => toggleIngredient(idx)}
                  aria-pressed={isChecked}
                  className="flex w-full items-start gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={cn(
                      "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
                      isChecked
                        ? "border-forest bg-forest text-paper"
                        : "border-ink/30 bg-paper group-hover:border-forest"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-sm leading-relaxed transition-colors",
                      isChecked ? "text-ink-light line-through" : "text-ink"
                    )}
                  >
                    {scaled && (
                      <strong className="font-mono font-medium tabular-nums text-forest">
                        {scaled} {ing.unit}
                      </strong>
                    )}{" "}
                    {ing.item}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Steps */}
      <div className="mt-8">
        <h3 className="font-serif text-xl font-medium text-ink">Modo de preparo</h3>
        <ol className="mt-4 flex flex-col gap-3">
          {recipe.steps.map((step, idx) => {
            const isDone = checkedSteps.includes(idx);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={isDone}
                  className="flex w-full items-start gap-4 text-left cursor-pointer group"
                >
                  <span
                    className={cn(
                      "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs tabular-nums border transition-colors",
                      isDone
                        ? "border-forest bg-forest text-paper"
                        : "border-ink/20 bg-paper text-ink-light group-hover:border-forest group-hover:text-forest"
                    )}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-sm leading-relaxed sm:text-[0.95rem]",
                      isDone ? "text-ink-light line-through" : "text-ink"
                    )}
                  >
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {recipe.caution && (
        <div className="mt-8 border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink-light">
          <strong className="font-medium text-ink">Atenção:</strong> {recipe.caution}
        </div>
      )}
    </section>
  );
}
