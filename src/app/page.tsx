import Image from "next/image";

export default function Home() {
  return (
    <article className="bg-stone-100 sm:pt-10 sm:pb-10">
      <div className="bg-white sm:max-w-3xl sm:rounded-3xl mx-auto">
        <div className="mx-auto max-w-7xl sm:pt-6 sm:px-6 lg:px-8">
          <picture>
            <img
              src="/images/image-omelette.jpeg"
              alt="Picture of an omelette"
              className="sm:rounded-xl"
            />
          </picture>
        </div>
        <div className="font-outfit px-10 mt-12 max-w-3xl mx-auto">
          <h1 className="font-extrabold font-young mb-6 text-stone-900 text-5xl">
            Simple Omelette Recipe
          </h1>
          <p className="font-outfit text-lg text-stone-600 mb-6">
            An easy and quick dish, perfect for any meal. This classic omelette
            combines beaten eggs cooked to perfection, optionally filled with
            your choice of cheese, vegetables, or meats.
          </p>
          <SummaryComponent
            title="Preparation time"
            total="Approximately 10 minutes"
            preperation="5 minutes"
            cooking="5 minutes"
          />
          <IngredientComponent
            title="Ingredients"
            ingredients={[
              "2-3 large eggs",
              "Salt, to taste Pepper, to taste",
              "1 tablespoon of butter or oil",
              "Optional fillings: cheese, diced vegetables, cooked meats, herbs",
            ]}
          ></IngredientComponent>
          <hr className="text-stone-150 my-5" />
          <InstructionsComponent
            title="Instructions"
            instructions={[
              {
                name: "Beat the eggs:",
                description:
                  "In a bowl, beat the eggs with a pinch of salt and pepper until they are well mixed. You can add a tablespoon of water or milk for a fluffier texture.",
              },
              {
                name: "Heat the pan:",
                description:
                  "Place a non-stick frying pan over medium heat and add butter or oil.",
              },
              {
                name: "Cook the omelette: ",
                description:
                  "Once the butter is melted and bubbling, pour in the eggs. Tilt the pan to ensure the eggs evenly coat the surface.",
              },
              {
                name: "Add fillings (optional):",
                description:
                  "When the eggs begin to set at the edges but are still slightly runny in the middle, sprinkle your chosen fillings over one half of the omelette.",
              },
              {
                name: "Fold and serve:",
                description:
                  "As the omelette continues to cook, carefully lift one edge and fold it over the fillings. Let it cook for another minute, then slide it onto a plate. ",
              },
              {
                name: "Enjoy:",
                description:
                  "Serve hot, with additional salt and pepper if needed.",
              },
            ]}
          />
          <hr className="text-stone-150 my-5" />
          <NutritionComponent
            title="Nutrition"
            text="Nutrition The table below shows nutritional values per serving without
          the additional fillings."
            entries={[
              { label: "Calories", value: "277kcal" },
              { label: "Carbs", value: "0g" },
              { label: "Protein", value: "20g" },
              { label: "Fat", value: "22g" },
            ]}
          />
          <div className="attribution">
            Challenge by{" "}
            <a
              href="https://www.frontendmentor.io?ref=challenge"
              target="_blank"
            >
              Frontend Mentor
            </a>
            . Coded by <a href="#">Your Name Here</a>.
          </div>
        </div>
      </div>
    </article>
  );
}

interface PlaceHolderProperties {
  children: React.ReactNode;
}

interface SummaryProperties {
  title: string;
  total: string;
  preperation: string;
  cooking: string;
}

// Reusable Summary Component
function SummaryComponent({
  title,
  total,
  preperation,
  cooking,
}: SummaryProperties) {
  return (
    <div className="bg-rose-50 p-4 mb-8 rounded-2xl">
      <h3 className="text-rose-800 font-semibold text-2xl mb-4">{title}</h3>
      <ul className="list-disc pl-6 marker:text-rose-800 text-stone-600">
        <li className="pl-5 pb-2">
          <div className="flex">
            <p>
              <span className="font-bold pr-1">Total:</span>
              {total}
            </p>
          </div>
        </li>
        <li className="pl-5 pb-2">
          <div className="flex">
            <p className="font-bold pr-1">Preparation:</p>
            <p>{preperation}</p>
          </div>
        </li>
        <li className="pl-5 pb-2">
          <div className="flex">
            <p className="font-bold pr-1">Cooking:</p>
            <p>{cooking}</p>
          </div>
        </li>
      </ul>
    </div>
  );
}

interface IngredientProperties {
  title: string;
  ingredients: string[];
}

// Reusable Ingredient Component
function IngredientComponent({ title, ingredients }: IngredientProperties) {
  return (
    <div className="max-w-2xs">
      <h2 className="text-4xl mb-5 font-young text-brown-800">{title}</h2>
      <ul className="pl-6 font-medium list-disc text-stone-600 marker:text-brown-800">
        {ingredients.map((str, index) => (
          <li className="pl-5 pb-2" key={index}>
            {str}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface InstructionComponent {
  title: string;
  instructions: Instruction[];
}

interface Instruction {
  name: string;
  description: string;
}

// Reusable Instructions Component
function InstructionsComponent({ title, instructions }: InstructionComponent) {
  return (
    <div>
      <h2 className="text-4xl mb-5 font-young text-brown-800">{title}</h2>
      <ol className="pl-6 font-medium list-decimal text-stone-600 marker:text-brown-800 marker:font-bold">
        {instructions.map((instruction, index) => (
          <li key={index} className="pl-5 pb-2">
            <p>
              <span className="font-bold">{instruction.name}</span>{" "}
              {instruction.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface NutritionComponent {
  title: string;
  text: string;
  entries: NutritionEntry[];
}

interface NutritionEntry {
  label: string;
  value: string;
}
// Reusable Nutrition Component
function NutritionComponent({ title, text, entries }: NutritionComponent) {
  return (
    <div className="mb-10">
      <h2 className="text-4xl mb-5 font-young text-brown-800">{title}</h2>
      <p className="text-stone-600 font-medium mb-6">{text}</p>
      {entries.map((entry, index) => (
        <div key={index}>
          <div className="flex">
            <div className="w-1/2">
              <p className="pl-10 text-stone-600 font-medium">{entry.label}</p>
            </div>
            <div>
              <p className="pr-10 text-brown-800 font-bold">{entry.value}</p>
            </div>
          </div>
          {index < entries.length - 1 && (
            <hr className="text-stone-150 my-2 mr-10" />
          )}
        </div>
      ))}
    </div>
  );
}
