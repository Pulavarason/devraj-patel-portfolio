// EDIT ME: which photographs appear on the home page.
export const home = {
  hero: "p446.jpg",
  heroAlt: "A lone figure casting a net from a bamboo raft in morning mist",
  // "The art of noticing": the camera starts close on `detail` and pulls back to the whole frame.
  noticing: {
    wide: "p540.jpg",
    wideAlt: "Two cyclists beside a river, reflected below a curved facade",
    // Point of the photo (in %) that the sequence begins on.
    focus: { x: 26, y: 50 },
    split: { left: "p578.jpg", right: "p549.jpg" },
    // The photograph seen through the word "Notice".
    wordFill: "p469.jpg",
    story: [
      { file: "p251.jpg", line: "A silhouette crosses before the city wakes." },
      { file: "p181.jpg", line: "Light finds one side of a face and stays." },
      { file: "p539.jpg", line: "Snow turns a commute into theatre." },
      { file: "p449.jpg", line: "From above, water becomes night sky." },
      { file: "p469.jpg", line: "Stone remembers every current." },
    ],
  },
};
