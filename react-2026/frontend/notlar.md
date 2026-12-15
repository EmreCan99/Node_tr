CREATE TABLE puzzles (
    id SERIAL PRIMARY KEY,
    word TEXT NOT NULL,
    question TEXT NOT NULL
);

INSERT INTO puzzles (word, question)
VALUES ('ECHO', 'A reflected sound wave.')
RETURNING *;

INSERT INTO puzzles (word, question)
VALUES ('hook', 'a curved piece of metal or plastic used for hanging something on, or a similar object used for catching fish')
RETURNING *;