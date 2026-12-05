/**
 * Short author notes for the library. One entry per writer, reused by every book of theirs,
 * so the page can say something about the person without repeating a paragraph in 300 files.
 * Years and facts are the standard ones; the judgements are the site's own.
 */

export interface AuthorBio {
  years: string;
  bio: string;
}

export const authorBios: Record<string, AuthorBio> = {
  'Agatha Christie': {
    years: '1890–1976',
    bio: 'Devon-born, trained as a pharmacist, and she learned poisons well enough to use them for fifty years of plots. Christie wrote sixty-six detective novels and invented the two conventions the genre still runs on: the closed circle of suspects, and the ending that reorganises everything you have already read. She is the best-selling novelist of any kind, which is a fact she treated with mild embarrassment.',
  },
  'Arthur Conan Doyle': {
    years: '1859–1930',
    bio: 'Edinburgh-trained physician who could not make a living from medicine and made one from a detective instead. Doyle wrote history, spiritualist tracts and a profitable Sherlock Holmes, and spent decades trying to kill the character off. He was knighted for a Boer War pamphlet rather than for the stories, which he minded more than he admitted.',
  },
  'Jules Verne': {
    years: '1828–1905',
    bio: 'A Nantes stockbroker’s son who wrote for the theatre until a publisher talked him into travel adventures with the science spelled out. Verne did the research himself, from ships’ logs and engineering manuals, and his best books are less about the future than about the machinery people already had and the places they had not yet reached.',
  },
  'Jane Austen': {
    years: '1775–1817',
    bio: 'Wrote six novels in the quiet of Hampshire and published four of them anonymously. Her subject was the small print of courtship: money, property, who may speak first, and what a person will admit to wanting. The irony is so steady that readers still mistake it for gentleness.',
  },
  'Charles Dickens': {
    years: '1812–1870',
    bio: 'Left school at twelve to work in a boot-blacking factory while his father sat in a debtors’ prison, and never stopped writing about children who were owed something. He published in monthly parts, edited two magazines, gave public readings until his voice failed, and made the Victorian novel a mass form.',
  },
  'Mark Twain': {
    years: '1835–1910',
    bio: 'Samuel Clemens took a riverboat pilot’s word for a pen name and spent the rest of his life explaining things in the plainest American available. He was a printer, a miner, a reporter and a bankrupt publisher, and the voice in his best books is a careful imitation of a man who has nothing to prove.',
  },
  'Oscar Wilde': {
    years: '1854–1900',
    bio: 'Dublin-born, Oxford-polished, and famous before he had written anything worth keeping. His comedies are machines for making epigrams, and they still work. Two years of hard labour for “gross indecency” ended his career; he died in Paris at forty-six owing money to the hotel.',
  },
  'H. G. Wells': {
    years: '1866–1946',
    bio: 'A draper’s apprentice who won a scholarship to biology and turned the new sciences into stories at speed. Wells wrote the first novels about time travel and invisible men, then spent forty years writing utopias and arguments, and was disappointed by nearly all of it.',
  },
  'H. P. Lovecraft': {
    years: '1890–1937',
    bio: 'Providence recluse who wrote for pulp magazines, corrected other people’s manuscripts for a penny a word, and died poor and largely unread. His method was to withhold the monster and describe the narrator’s reaction instead. The influence is enormous; the prose is an acquired taste.',
  },
  'G. K. Chesterton': {
    years: '1874–1936',
    bio: 'A London journalist who argued in paragraphs and thought in paradoxes. Chesterton wrote Father Brown to prove that a detective story could be a moral one, and he was generous to his opponents in a way that annoyed them more than insult would have.',
  },
  'Robert Louis Stevenson': {
    years: '1850–1894',
    bio: 'Edinburgh engineer’s son who went to law, then to sea, then to Samoa for his lungs. Stevenson wrote adventure, horror and verse with the same unhurried sentence, and died at forty-four with a novel unfinished on the desk.',
  },
  'Joseph Conrad': {
    years: '1857–1924',
    bio: 'Józef Korzeniowski went to sea at seventeen, sailed for twenty years, then wrote in his third language. His subject is what a person does when nobody is watching and the rules have stopped applying, and he is suspicious of every character who claims to be civilised.',
  },
  'Franz Kafka': {
    years: '1883–1924',
    bio: 'Prague insurance clerk who wrote at night and asked his friend to burn the manuscripts. Max Brod did not, which is why we have the novels. Kafka’s sentences are flat and exact, and the situations are impossible in a way that feels administrative rather than fantastic.',
  },
  'Leo Tolstoy': {
    years: '1828–1910',
    bio: 'Count, soldier, landowner, novelist, then a moralist who gave most of it up. Tolstoy distrusted fiction late in life and wrote pamphlets instead, but the novels remain the widest account anyone has given of how a society works and what it costs to live in one.',
  },
  'Fyodor Dostoyevsky': {
    years: '1821–1881',
    bio: 'Arrested at twenty-eight for reading the wrong books, taken to be shot, reprieved at the last minute, and sent to Siberia for four years. Everything he wrote afterwards argues with that reprieve. He wrote fast, in instalments, for money, and the mess is part of the force.',
  },
  'Herman Melville': {
    years: '1819–1891',
    bio: 'Went whaling at nineteen, jumped ship, and turned the voyage into a career that ended in the customs house. Melville was famous at thirty and forgotten at fifty. He wrote Moby-Dick in a year of furious reading, and it sold badly enough to end his market.',
  },
  'Nathaniel Hawthorne': {
    years: '1804–1864',
    bio: 'A Salem custom-house official who traced his family back to a judge at the witch trials and never quite got over it. Hawthorne wrote about guilt as an inheritance, in prose that is slower and more exact than his contemporaries thought necessary.',
  },
  'Louisa May Alcott': {
    years: '1832–1888',
    bio: 'Wrote for money from the age of fifteen, nursed wounded soldiers in the Civil War, and produced the book that made her rich when a publisher asked for “a girls’ story”. She preferred thrillers and never entirely forgave the success of the gentle one.',
  },
  'L. M. Montgomery': {
    years: '1874–1942',
    bio: 'Prince Edward Island schoolteacher who published Anne of Green Gables after years of rejection slips and then wrote sequels she found increasingly tedious. Her best pages are about landscape and about the private life of a person who talks too much.',
  },
  'L. Frank Baum': {
    years: '1856–1919',
    bio: 'Failed salesman, failed newspaperman, and a father who told his children stories until one of them asked him to write the good one down. Baum spent the rest of his life trying to repeat The Wizard of Oz, and never did.',
  },
  'J. M. Barrie': {
    years: '1860–1937',
    bio: 'A Scottish journalist turned playwright who never grew up in the way he recommended to others. Barrie wrote Peter Pan for a family of boys he was close to, and the story’s cheerfulness sits on top of a real grief about children who grow up or do not.',
  },
  'Kenneth Grahame': {
    years: '1859–1932',
    bio: 'Bank of England secretary who told riverbank stories to his son, then published them after retiring. Grahame wrote about boats, weather and the pleasure of doing nothing, and there is more melancholy in the book than the anthologies suggest.',
  },
  'Plato': {
    years: 'c. 429–347 BC',
    bio: 'Athenian aristocrat who gave up politics after watching a democracy execute his teacher, and spent the rest of his life writing dialogues in which Socrates loses arguments less often than he should. Nearly every later question about justice starts in these texts.',
  },
  'Marcus Aurelius': {
    years: '121–180',
    bio: 'Roman emperor for nineteen years, most of them at war or managing plague, and the last of the so-called good ones. The Meditations are notes to himself, never intended for publication, which is why they are short-tempered, repetitive and unusually honest about the difficulty of being fair.',
  },
  'Friedrich Nietzsche': {
    years: '1844–1900',
    bio: 'Professor of philology at twenty-four, resented by his colleagues, and ill for most of his working life. Nietzsche wrote in aphorisms because he distrusted systems, and he was read badly for a century by people who wanted a programme instead of an argument.',
  },
  'Edgar Allan Poe': {
    years: '1809–1849',
    bio: 'Orphaned, in debt, and employed as a magazine editor who reviewed everything and was paid almost nothing. Poe invented the detective story, wrote the horror tale that others still copy, and argued that a poem should be built like a machine. He died at forty under circumstances nobody has explained.',
  },
  'George Eliot': {
    years: '1819–1880',
    bio: 'Mary Ann Evans wrote under a man’s name, lived with a married man for twenty years, and translated German theology for money. Her novels are the most intelligent of the Victorian ones and the least willing to let a character off with a generous sentence.',
  },
};
