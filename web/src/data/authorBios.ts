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
  'William Shakespeare': {
    years: '1564–1616',
    bio: 'An actor and shareholder in a playing company, which explains more about the plays than the biographies do: they were written to be performed by a fixed group of men in a fortnight. He retired to Stratford, left no manuscripts, and the First Folio was assembled by colleagues seven years after his death.',
  },
  'Bram Stoker': {
    years: '1847–1912',
    bio: 'Dublin-born civil servant who became business manager of the Lyceum Theatre and spent thirty years looking after Henry Irving. Stoker wrote eleven novels; only the one about the vampire is read, and he knew it, having written a stage version first.',
  },
  'Mary Wollstonecraft Shelley': {
    years: '1797–1851',
    bio: 'Daughter of two political writers, wife of a poet, and the author of a novel she began at eighteen during a wet summer in Geneva. After Shelley drowned she edited his poems, wrote more novels, and supported the household by her pen.',
  },
  'Gustave Flaubert': {
    years: '1821–1880',
    bio: 'A Rouen surgeon’s son who wrote slowly, read everything, and treated the sentence as the unit of morality. He was tried for obscenity, acquitted, and spent the rest of his life on a novel about two clerks copying other people’s words.',
  },
  'Hermann Hesse': {
    years: '1877–1962',
    bio: 'Born to missionary parents, briefly a bookseller and a mechanic, and a pacifist during the First World War, which cost him his readers in Germany. Hesse wrote about the conflict between the disciplined life and the asking one, and was rediscovered by a generation that had not read him.',
  },
  'Ernest Hemingway': {
    years: '1899–1961',
    bio: 'Ambulance driver in Italy at eighteen, reporter in Paris at twenty-two, and a writer who built a style out of what he refused to say. The early stories are the strongest work; the later books are a public figure arguing with his own reputation.',
  },
  'Niccolò Machiavelli': {
    years: '1469–1527',
    bio: 'Florentine secretary for fourteen years, dismissed when the republic fell, imprisoned and tortured, then retired to a farm to write. He wrote comedies as well as political tracts, and thought of himself as a historian.',
  },
  'Thomas Hobbes': {
    years: '1588–1679',
    bio: 'Tutor to a noble family, translator of Thucydides, and a man who spent the civil war in Paris arguing for absolute sovereignty. He published Leviathan at sixty-three and was accused of atheism by almost everyone.',
  },
  'Charles Darwin': {
    years: '1809–1882',
    bio: 'A naturalist who disliked controversy, spent five years on a survey ship, and then twenty years checking his own theory before publishing it because a younger man had reached the same conclusion. His later books on earthworms and orchids are better written than the famous one.',
  },
  'David Hume': {
    years: '1711–1776',
    bio: 'Scottish philosopher and historian who wrote his best book at twenty-six and watched it sell nothing. He was cheerful, fat, and famously without religious belief in an age that minded. His History of England was the bestseller.',
  },
  'Immanuel Kant': {
    years: '1724–1804',
    bio: 'Never travelled more than a hundred miles from Königsberg, lectured on geography and anthropology to pay the bills, and rewrote philosophy in his fifties. The prose is difficult because he was inventing the vocabulary as he went.',
  },
  'Edmund Burke': {
    years: '1729–1797',
    bio: 'Irish-born MP and orator who spent decades arguing about empire, India and America before turning on the French Revolution. He was on the right side of the American question and the wrong side of his own party, and he wrote better than either.',
  },
  'John Stuart Mill': {
    years: '1806–1873',
    bio: 'Educated at home by his father from the age of three, employed by the East India Company for thirty-five years, and the most systematic liberal of the century. He wrote the Autobiography knowing it would be read as a case against his own upbringing.',
  },
  'José Rizal': {
    years: '1861–1896',
    bio: 'Filipino physician, novelist and linguist, executed by the Spanish at thirty-five. He wrote two novels in Spanish that a colony was not supposed to be able to write, and the books were used as evidence against him.',
  },
  'Sun Tzu': {
    years: 'c. 544–496 BC',
    bio: 'A Chinese strategist about whom almost nothing is certain, including whether he was one person. The thirteen chapters attributed to him are probably a compilation, and they have been read as strategy, management and philosophy ever since.',
  },
  'Confucius': {
    years: '551–479 BC',
    bio: 'A minor official in the state of Lu who taught students, failed to get a government post he thought he deserved, and left no writings. The Analects are his students’ notes, which is why they sound like a teacher rather than a system.',
  },
  'Laozi': {
    years: 'c. 6th century BC',
    bio: 'Traditionally an archive keeper who rode west and wrote eighty-one chapters at the request of a guard. Historians doubt he existed in the form described; the text is a compilation, and its anonymity is part of its authority.',
  },
  'Dante Alighieri': {
    years: '1265–1321',
    bio: 'Florentine poet and politician, exiled in 1302 and never allowed home. He wrote the Comedy in exile, in Italian rather than Latin, and put his enemies in hell with their names attached.',
  },
  'Homer': {
    years: 'c. 8th century BC',
    bio: 'Nothing is known, including whether one person wrote both poems. The Iliad and the Odyssey came out of an oral tradition and were fixed in writing at some point in the sixth century; the scholarship is a history of arguments about that sentence.',
  },
  'Cervantes Saavedra': {
    years: '1547–1616',
    bio: 'Soldier at Lepanto, captive in Algiers for five years, tax collector, and repeatedly in debt. He was fifty-eight when the first part of Don Quixote appeared and it made him famous too late to make him comfortable.',
  },
  'Alexandre Dumas': {
    years: '1802–1870',
    bio: 'A dramatist who turned to serial novels and employed a workshop of collaborators. Dumas was extravagant, generous and frequently bankrupt, and the best of his books have a speed that no careful writer could imitate.',
  },
  'Victor Hugo': {
    years: '1802–1885',
    bio: 'Poet, novelist, senator and exile. Hugo spent nineteen years on the Channel Islands after opposing Napoleon III and wrote his largest books there, sending the manuscripts back to Paris by post.',
  },
  'Anton Chekhov': {
    years: '1860–1904',
    bio: 'A doctor who wrote comic stories for magazines to support his family, then kept writing after the practice took over. He said medicine was his wife and literature his mistress, and died of tuberculosis in a German spa at forty-four.',
  },
  'Guy De Maupassant': {
    years: '1850–1893',
    bio: 'A clerk in the Ministry of Education who was trained by Flaubert and wrote three hundred stories in a decade. He contracted syphilis young, went mad at forty, and died in an asylum.',
  },
  'Henrik Ibsen': {
    years: '1828–1906',
    bio: 'Norwegian apothecary’s assistant who ran a theatre that failed, then left for twenty-seven years of self-imposed exile in Italy and Germany. He wrote the plays that made the modern stage argue in public.',
  },
  'Bernard Shaw': {
    years: '1856–1950',
    bio: 'Dublin-born, London-based, a vegetarian, a socialist and the most argumentative playwright of his age. Shaw wrote prefaces longer than his plays and reviews sharper than either.',
  },
  'Charlotte Brontë': {
    years: '1816–1855',
    bio: 'A parson’s daughter who taught, was a governess, and wrote in secret with her sisters. She outlived them by six years and died in pregnancy, having published four novels and edited her sister’s work.',
  },
  'Walt Whitman': {
    years: '1819–1892',
    bio: 'Printer, teacher, journalist and hospital volunteer during the Civil War. Whitman published Leaves of Grass at his own expense in 1855 and spent the next thirty-seven years revising it, adding poems and removing others.',
  },
  'Benjamin Franklin': {
    years: '1706–1790',
    bio: 'Printer, inventor, postmaster and diplomat, the fifteenth of seventeen children and largely self-taught. He wrote the Autobiography in four sittings over nineteen years and never finished it.',
  },
  'Frederick Douglass': {
    years: '1818–1895',
    bio: 'Born into slavery in Maryland, taught himself to read, escaped at twenty, and spent the rest of his life as an editor, orator and officeholder. He wrote three autobiographies because readers kept doubting the first.',
  },
  'Friedrich Wilhelm Nietzsche': {
    years: '1844–1900',
    bio: 'Professor of philology at twenty-four, ill for most of his working life, and unpublished in any meaningful sense until after his collapse. He wrote in aphorisms because he distrusted systems, and he was read badly for a century by people who wanted a programme instead of an argument.',
  },
  'Henry Seton Merriman': {
    years: '1862–1903',
    bio: 'The pen name of Henry Stacpoole, a shipping clerk’s son who wrote nineteen novels about money, politics and the sea before dying at forty. He sold well in his lifetime and is now almost entirely unread.',
  },
  'Dorothy M. Richardson': {
    years: '1873–1957',
    bio: 'A schoolteacher and clerk who wrote Pilgrimage, a sequence of twelve novels about one woman’s consciousness, published between 1915 and 1938. She is the first English novelist to make interior life the whole of the form.',
  },
  'Hilaire Belloc': {
    years: '1870–1953',
    bio: 'French-English Catholic writer, MP for four years, and a man who argued in prose for sixty. Belloc wrote history, verse for children, travel books about boats, and a great deal of controversy that has not worn well.',
  },
  'Edgar Rice Burroughs': {
    years: '1875–1950',
    bio: 'Failed at a dozen jobs before writing pulp science fiction at thirty-six. Burroughs produced a book a year for four decades, invented Tarzan, and treated plot as a delivery mechanism for speed.',
  },
  'H. C. McNeile': {
    years: '1888–1937',
    bio: 'A Royal Engineers officer who survived the Somme and wrote thrillers under the name Sapper. His hero Bulldog Drummond was enormously popular and is a useful measure of what interwar Britain wanted to believe about itself.',
  },
  'Tobias Smollett': {
    years: '1721–1771',
    bio: 'A ship’s surgeon who turned his voyages into novels, edited a magazine, translated Cervantes, and died in Italy with his health gone. Smollett wrote faster and coarser than his rivals and Dickens learned from him.',
  },
  'Aristophanes': {
    years: 'c. 446–386 BC',
    bio: 'The only comic playwright of classical Athens whose work survives, which means eleven plays out of perhaps forty. He mocked politicians by name, put them on stage, and won prizes for it.',
  },
  'Dorothy Sayers': {
    years: '1893–1957',
    bio: 'One of the first women to take a degree at Oxford, a copywriter for an advertising agency, and the inventor of Lord Peter Wimsey. She gave up detective fiction for Dante and translated the Divine Comedy into terza rima.',
  },
  'George MacDonald': {
    years: '1824–1905',
    bio: 'A Scottish Congregational minister who was asked to leave his pulpit for preaching that God would save everyone. He wrote fairy tales, novels and sermons, and both Lewis and Tolkien acknowledged the debt.',
  },
  'A. E. W. Mason': {
    years: '1865–1948',
    bio: 'Actor, playwright, MP and novelist, and the creator of Inspector Hanaud. Mason was the first writer to make a detective’s method explicit as a piece of psychology rather than a trick.',
  },
  'Charlotte M. Yonge': {
    years: '1823–1901',
    bio: 'Victorian novelist and editor, author of over a hundred books, most of them about families in cathedral towns. She was deeply conservative and wrote better than her opinions allowed her to admit.',
  },
  'Anna Katharine Green': {
    years: '1846–1935',
    bio: 'American poet and novelist who wrote The Leavenworth Case in 1878 and is usually credited as the first woman to write a successful detective novel. Her plots turn on legal procedure, which she researched.',
  },
  'Fergus Hume': {
    years: '1859–1932',
    bio: 'New Zealand-born lawyer who wrote The Mystery of a Hansom Cab in 1886, sold it outright for fifty pounds, and watched it become the best-selling detective novel of the century. He wrote over a hundred more and none of them matched it.',
  },
  'Jane C. Loudon': {
    years: '1807–1858',
    bio: 'Writer on gardening and domestic economy, and the author of The Mummy!, a science fiction novel published anonymously in 1827. She wrote it to pay debts and did not think of it as literature.',
  },
  'John Buchan': {
    years: '1875–1940',
    bio: 'Scottish barrister, publisher, MP and eventually Governor General of Canada. He wrote The Thirty-Nine Steps in a few weeks while ill, and it invented the chase thriller as a form.',
  },
  'Sheridan Le Fanu': {
    years: '1814–1873',
    bio: 'Dublin magazine publisher and ghost-story writer, working in the tradition that produced Dracula. He wrote under several names, owned a newspaper, and was known for never explaining his ghosts.',
  },
};
