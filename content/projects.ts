// EDIT ME: featured projects. Titles, years and text are placeholders, not real commissions.
export type Project = {
  slug: string; title: string; category: string; year: string;
  summary: string; cover: string; images: string[];
};

const text = "[Project description placeholder. Say who or what this was, what you set out to show, and how you shot it.]";

export const projects: Project[] = [
  { slug: "still-water", title: "Still Water", category: "Travel", year: "Year", summary: text,
    cover: "p446.jpg", images: ["p489.jpg", "p236.jpg", "p238.jpg", "p604.jpg"] },
  { slug: "half-light", title: "Half Light", category: "Portraits", year: "Year", summary: text,
    cover: "p577.jpg", images: ["p181.jpg", "p578.jpg", "p398.jpg", "p352.jpg"] },
  { slug: "saffron-study", title: "Saffron Study", category: "Fashion", year: "Year", summary: text,
    cover: "p136.jpg", images: ["p98.jpg", "p523.jpg", "p334.jpg", "p597.jpg"] },
  { slug: "the-evening-vow", title: "The Evening Vow", category: "Weddings", year: "Year", summary: text,
    cover: "p545.jpg", images: ["p138.jpg", "p303.jpg", "p579.jpg", "p624.jpg"] },
];
