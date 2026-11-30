// merges arrays from bonusContent.js & concepts.js to one array
const units = [
  ...chapters.map((chapter, chapterIndex) => ({
    ...chapter,
    sections: lessonsByChapter[chapterIndex].map((lesson, sectionIndex) => [
      lesson.number,
      lesson.title,
      [lesson.intro, conceptsBySection[chapterIndex][sectionIndex]],
      lesson.example,
      flashcardsBySection[chapterIndex][sectionIndex]
    ]),
    flashcards: flashcardsBySection[chapterIndex].flat(),
    practice: practiceByChapter[chapterIndex],
    quiz: quizzesByChapter[chapterIndex]
  })),
  ...bonusUnits.map((unit, index) => ({
    ...unit,
    concepts: reviewConcepts[index],
    example: reviewExamples[index],
    flashcards: reviewFlashcards[index],
    practice: reviewPractice[index],
    quiz: reviewQuizzes[index]
  }))
];
