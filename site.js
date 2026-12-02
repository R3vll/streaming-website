/* AetherStream multi-page catalog with a live search service and an embedded fallback. */
const SITE = {"catalog":[{"title":"The Shawshank Redemption","year":1994,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":1},{"title":"The Godfather","year":1972,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":2},{"title":"The Dark Knight","year":2008,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg","type":"movie","rank":3},{"title":"The Godfather Part II","year":1974,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMDIxMzBlZDktZjMxNy00ZGI4LTgxNDEtYWRlNzRjMjJmOGQ1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":4},{"title":"The Lord of the Rings: The Return of the King","year":2003,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMTZkMjBjNWMtZGI5OC00MGU0LTk4ZTItODg2NWM3NTVmNWQ4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":5},{"title":"12 Angry Men","year":1957,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYjE4NzdmOTYtYjc5Yi00YzBiLWEzNDEtNTgxZGQ2MWVkN2NiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":6},{"title":"Schindler's List","year":1993,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BNjM1ZDQxYWUtMzQyZS00MTE1LWJmZGYtNGUyNTdlYjM3ZmVmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":7},{"title":"The Lord of the Rings: The Fellowship of the Ring","year":2001,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNzIxMDQ2YTctNDY4MC00ZTRhLTk4ODQtMTVlOWY4NTdiYmMwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":8},{"title":"Pulp Fiction","year":1994,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":9},{"title":"The Lord of the Rings: The Two Towers","year":2002,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMGQxMDdiOWUtYjc1Ni00YzM1LWE2NjMtZTg3Y2JkMjEzMTJjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":10},{"title":"The Good, the Bad and the Ugly","year":1966,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMWM5ZjQxM2YtNDlmYi00ZDNhLWI4MWUtN2VkYjBlMTY1ZTkwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":11},{"title":"Forrest Gump","year":1994,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":12},{"title":"Inception","year":2010,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg","type":"movie","rank":13},{"title":"Fight Club","year":1999,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":14},{"title":"Star Wars: Episode V - The Empire Strikes Back","year":1980,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMTkxNGFlNDktZmJkNC00MDdhLTg0MTEtZjZiYWI3MGE5NWIwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":15},{"title":"The Matrix","year":1999,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":16},{"title":"Interstellar","year":2014,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":17},{"title":"GoodFellas","year":1990,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BN2E5NzI2ZGMtY2VjNi00YTRjLWI1MDUtZGY5OWU1MWJjZjRjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":18},{"title":"One Flew Over the Cuckoo's Nest","year":1975,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BYjBkMjgzMzYtNzRiMS00NDc3LWE4YTUtZjYxYjZhNjNhYzhhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":19},{"title":"Seven","year":1995,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BY2IzNzMxZjctZjUxZi00YzAxLTk3ZjMtODFjODdhMDU5NDM1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":20},{"title":"It's a Wonderful Life","year":1946,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BMDM4OWFhYjEtNTE5Yy00NjcyLTg5N2UtZDQwNDZlYjlmNDU5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":21},{"title":"The Silence of the Lambs","year":1991,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNDdhOGJhYzctYzYwZC00YmI2LWI0MjctYjg4ODdlMDExYjBlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":22},{"title":"Saving Private Ryan","year":1998,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZGZhZGQ1ZWUtZTZjYS00MDJhLWFkYjctN2ZlYjE5NWYwZDM2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":23},{"title":"Seven Samurai","year":1954,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZjliMWExOTMtZDQ3ZS00NWU3LWIyN2EtMjllNzk3ZTNlYzg4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":24},{"title":"The Green Mile","year":1999,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_.jpg","type":"movie","rank":25},{"title":"City of God","year":2002,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BYjY4NGI5OTUtY2ZlZS00Zjk4LTk5N2MtN2JmYWVjNGNmMGRlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":26},{"title":"Life Is Beautiful","year":1997,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZTBhOGYzZjQtYzE0Mi00MGIwLWE0MWYtNzMxNTM2OTFkM2NjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":27},{"title":"Terminator 2: Judgment Day","year":1991,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNGMyMGNkMDUtMjc2Ni00NWFlLTgyODEtZTY2MzBiZTg0OWZiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":28},{"title":"Back to the Future","year":1985,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BZmM3ZjE0NzctNjBiOC00MDZmLTgzMTUtNGVlOWFlOTNiZDJiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":29},{"title":"Star Wars: Episode IV - A New Hope","year":1977,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BOGUwMDk0Y2MtNjBlNi00NmRiLTk2MWYtMGMyMDlhYmI4ZDBjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":30},{"title":"Gladiator","year":2000,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0MjkxNWQ1ZmJiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":31},{"title":"Spirited Away","year":2001,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":32},{"title":"The Pianist","year":2002,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMjEwNmEwYjgtNTk3ZC00NjljLTg5ZDctZTY3ZGQwZjRkZmQxXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":33},{"title":"Kill Bill: The Whole Bloody Affair","year":2004,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BZDc2YzhkODAtZmRmZS00YzcxLWJkYWEtM2ZhZjY3MmMyZmJiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":34},{"title":"Parasite","year":2019,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":35},{"title":"Grave of the Fireflies","year":1988,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BNTY5MmE2OGMtN2IxNC00MDY4LTkwMGEtZDUzOTYyNWE0ZTNjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":36},{"title":"Harakiri","year":1962,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZThiZjU5ZDQtZDI4Mi00ZGYyLTkzOTktYmIzZTFlZTkxYzg5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":37},{"title":"The Lion King","year":1994,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BZGRiZDZhZjItM2M3ZC00Y2IyLTk3Y2MtMWY5YjliNDFkZTJlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":38},{"title":"Psycho","year":1960,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BYjZhMzFiZjItODA3ZC00MmRhLWIzMGYtMmVjOWUwYTA3MTRjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":39},{"title":"The Departed","year":2006,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMTI1MTY2OTIxNV5BMl5BanBnXkFtZTYwNjQ4NjY3._V1_.jpg","type":"movie","rank":40},{"title":"Whiplash","year":2014,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMDFjOWFkYzktYzhhMC00NmYyLTkwY2EtYjViMDhmNzg0OGFkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":41},{"title":"The Prestige","year":2006,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BZWU0NWZhYzMtZmNlYy00MjA1LTgyZWEtYmNjNzdjYmRkOTkzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":42},{"title":"American History X","year":1998,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMzhiOTQ0NDItOTg0Zi00OGVmLWE0OGEtMTI4NDM0NWMxZWU4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":43},{"title":"Spider-Man: Across the Spider-Verse","year":2023,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":44},{"title":"Cinema Paradiso","year":1988,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMTljNzc4YWEtYTZlMS00ODMyLWIwMTAtNWQxY2VkMDEwYTk5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":45},{"title":"Léon: The Professional","year":1994,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BNGRkYTNhOWQtYmI0Ni00MjZhLWJmMzAtMTA2Mjg4NGNiNDU0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":46},{"title":"Casablanca","year":1942,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BNWEzN2U1YTYtYTQyMS00NTVkLWE2NGQtZWFlMmM0MDNjMmRiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":47},{"title":"The Intouchables","year":2011,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMTYxNDA3MDQwNl5BMl5BanBnXkFtZTcwNTU4Mzc1Nw@@._V1_.jpg","type":"movie","rank":48},{"title":"The Usual Suspects","year":1995,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BOTE5MDUxZDUtZWZmZC00NDVmLWFhOGQtNWI2YTc4NzY3MGQ0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":49},{"title":"Django Unchained","year":2012,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjQ1OV5BMl5BanBnXkFtZTcwODg1MDU4OA@@._V1_.jpg","type":"movie","rank":50},{"title":"Alien","year":1979,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BN2NhMDk2MmEtZDQzOC00MmY5LThhYzAtMDdjZGFjOGZjMjdjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":51},{"title":"Rear Window","year":1954,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BODZhOWI1ODgtMzdiOS00YjNkLTgwOGUtYmIyZDg5ZmQwMzQ1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":52},{"title":"Modern Times","year":1936,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BODVkZGFhNGQtYjdiYi00Njc4LWFmYTItNTlmNzJjMTg1ZDc5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":53},{"title":"Once Upon a Time in the West","year":1968,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BZjYyNGY1MDEtN2I1MC00MGVhLTljZTYtODQ1NzQ0ODc2NzZlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":54},{"title":"WALL·E","year":2008,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_.jpg","type":"movie","rank":55},{"title":"City Lights","year":1931,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BM2U4NjgzODUtODkyOC00YTE2LTlhNTItYzFlYmM1NTEzZDA2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":56},{"title":"Apocalypse Now","year":1979,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BZDhiMTljYjYtODc1Yy00MmEwLTg2OTYtYmE1YTRmNDE4MmEwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":57},{"title":"Avengers: Infinity War","year":2018,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_.jpg","type":"movie","rank":58},{"title":"Memento","year":2000,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMGQ3Y2Q4NjktN2E4Ny00Y2Q2LTliZDUtZTNiNjRhY2I0NGIyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":59},{"title":"Dune: Part Two","year":2024,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":60},{"title":"Breaking Bad","year":2008,"rating":9.5,"poster":"https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":1},{"title":"Planet Earth II","year":2016,"rating":9.4,"poster":"https://m.media-amazon.com/images/M/MV5BMzY4NDBkMWYtYzdkYy00YzBjLWJmODctMWM4YjYzZTdjNWE5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":2},{"title":"Planet Earth","year":2006,"rating":9.4,"poster":"https://m.media-amazon.com/images/M/MV5BY2NjNDUzOTgtMDFmNC00ZGQ4LWE5MDctMzczNGVlOGU1N2MyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":3},{"title":"Band of Brothers","year":2001,"rating":9.4,"poster":"https://m.media-amazon.com/images/M/MV5BYjdlNGJlYjQtMDU2Mi00ZjA1LWEwYzgtYzlmNDM5MmE1ZGUwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":4},{"title":"Chernobyl","year":2019,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BNzU0OTI4YTQtNGQ1ZS00ZjA4LTg3MTMtZjkyZWNjN2RiZDJmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":5},{"title":"Avatar: The Last Airbender","year":2005,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BMDMwMThjYWYtY2Q2OS00OGM2LTlkODQtNDJlZTZmMjAyYmFhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":6},{"title":"The Wire","year":2002,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BYjIxZTMwZmUtOTUzYS00YmU2LWJhNDAtNzA2NDg0NDA0MjVkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":7},{"title":"The Sopranos","year":1999,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BZjYwNWQwOTMtMzYwOS00NTcxLWFhNTYtNGQ4YjdmYTcyNDFkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":8},{"title":"Blue Planet II","year":2017,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BNmUwYThjM2UtNTg1Yy00MzRlLThhMmYtNjlmOWU0ZmQxZDA3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":9},{"title":"Cosmos: A Spacetime Odyssey","year":2014,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BYTRlMzk0NzctNTI3Ni00N2E2LWJiNGMtMDdlNjk1YWNmMzkyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":10},{"title":"Cosmos","year":1980,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BOTA5MWFhMzAtOWU1OS00Yjk4LTlkNGItNGI3N2VkNzcyNGU2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":11},{"title":"Our Planet","year":2019,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BZDE1NzlkNWMtNzFiMC00ZTgxLTgyMmItOTU5OGI2NWQ4MDMxXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":12},{"title":"Game of Thrones","year":2011,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BNGYxOGJkMjItZjVkZC00OGEzLWExNjktOTZmNGZhZmRlMTk2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":13},{"title":"Bluey","year":2018,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BYWU1YmQzMjEtMDNjOS00MGIyLWExY2ItZDAzNmU5NWViMGZmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":14},{"title":"The World at War","year":1973,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BM2I1OGUyNmYtZmNiOC00OGQ4LWFlNDEtYTM5ZTAxMDI4ZmMyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":15},{"title":"Attack on Titan","year":2013,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":16},{"title":"Fullmetal Alchemist: Brotherhood","year":2009,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BMzNiODA5NjYtYWExZS00OTc4LTg3N2ItYWYwYTUyYmM5MWViXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":17},{"title":"Life","year":2009,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BZDJjMzJiMTktMWZkZi00YWY0LWJjNGUtY2ZmNTFlOThhZTA4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":18},{"title":"The Last Dance","year":2020,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BOTQyYmQ1N2UtYjFkNS00NzgyLTk5YTUtYjExMDdjOTA3MGU2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":19},{"title":"The Twilight Zone","year":1959,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYjkyZmRmYmMtYTg5Zi00MjA0LTliYmQtMDU0NzBiZDcxNzA0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":20},{"title":"The Vietnam War","year":2017,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BYTQ1ZWYzMmQtNWU5OC00YWY0LTkyMWMtMTU0NjYxMjJkMmNjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":21},{"title":"Rick and Morty","year":2013,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZGQyZjk2MzMtMTcyNC00NGU3LTlmNjItNDExMWM4ZDFhYmQ2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":22},{"title":"Sherlock","year":2010,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMjRhZDdjMDYtMTg5Yy00NGI4LWI3ZDgtYjNkNDc4MzJkNDRjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":23},{"title":"Batman: The Animated Series","year":1992,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZjM2NjMwMjctZmMxZi00ZTRiLWI1NTItZDc4YTc4YWI2NTRjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":24},{"title":"Better Call Saul","year":2015,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMTAxOTQ0MjUzMzJeQTJeQWpwZ15BbWU4MDY0NTAxNzMx._V1_.jpg","type":"tv","rank":25},{"title":"The Office","year":2005,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZjQwYzBlYzUtZjhhOS00ZDQ0LWE0NzAtYTk4MjgzZTNkZWEzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":26},{"title":"Arcane","year":2021,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYjA2NzhlMDItNWRmZC00MzRjLWE3ZjAtZjBlZDAwOWY2ODdjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":27},{"title":"The Blue Planet","year":2001,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYjgyODJmY2YtZTk4Yy00MjBlLWFlM2YtNDIyMDk5YmQxMTllXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":28},{"title":"Clarkson's Farm","year":2021,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BNzA1Yzk0NzEtMmQwNi00ZmQyLWFmYTUtM2NjYjBkMGE3NDRkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":29},{"title":"Hunter X Hunter","year":2011,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":30},{"title":"Scam 1992: The Harshad Mehta Story","year":2020,"rating":9.2,"poster":"https://m.media-amazon.com/images/M/MV5BNGRkOTVjODgtNTBmZS00MDQ3LWE3ZjQtM2ZiNDQ3OWJkMjM2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":31},{"title":"Frozen Planet","year":2011,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMDE0ZTZlZDItOTgzNS00Zjg4LWEwOWEtYjc1YzY2MjliZTM5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":32},{"title":"Only Fools and Horses","year":1981,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BNGM0MjQ0NzAtMjVhNy00MzY4LTkyZTItMTk0YzUyNGY4ODZhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":33},{"title":"Human Planet","year":2011,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMDYxN2U4YjEtZmZjYS00NmJkLTg3Y2EtZjFmNmFiNmExMDMwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":34},{"title":"The Beatles Anthology","year":1995,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BZTczOGNiZTItY2U4OC00Mzk5LTgwYWYtMWJhNDAyZTVjYjllXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":35},{"title":"Dexter: Resurrection","year":2025,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMWFmZDE2OTktOWY1Yi00ZTBiLWE3NWUtMzdmNTM1ZmQ0ZGQzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":36},{"title":"The Civil War","year":1990,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BYTUwNTM2YTAtODA3Yi00YjU0LTliNzktM2YzMzk5NzU5ZTcyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":37},{"title":"As If","year":2021,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BOWY0ZGIyZjAtZDIxMC00NTY4LTgyNDEtYmMwMzBmNmQ0MmE1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":38},{"title":"Gravity Falls","year":2012,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BMTEzNDc3MDQ2NzNeQTJeQWpwZ15BbWU4MDYzMzUwMDIx._V1_.jpg","type":"tv","rank":39},{"title":"The Pitt","year":2025,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BMThjMjYxM2YtM2IzZC00NDdmLThiNDYtNzEyNzA0YTRmYTk3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":40},{"title":"The Body","year":2026,"rating":7.3,"poster":"https://m.media-amazon.com/images/M/MV5BZWYwZTZiZGEtNjBlOS00MGEzLWI3MmUtMTRhMWM4NzAwYTQ1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":1},{"title":"MobLand","year":2025,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BZDc4MmYxNTAtM2ViYy00YWQ4LThjZWUtNDZjNTZjNDFhNzBjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":2},{"title":"The Lord of the Rings: The Rings of Power","year":2022,"rating":6.8,"poster":"https://m.media-amazon.com/images/M/MV5BMjlhYTk3ZGQtNjdlYi00NDQyLTgxZTEtMzk0OTU5OTRhNGZhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":3},{"title":"Black Doves","year":2024,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BMDQyNzE2NmYtMzExMy00NTBjLWE4ODItNjI1OTNkZWVjNDUyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":5},{"title":"Nocturne","year":2026,"rating":7.4,"poster":"https://m.media-amazon.com/images/M/MV5BZDk1NTMyZDgtMzhlNi00NTBjLTk4MDMtNTkwMjcwODBhNDM5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":6},{"title":"Yellowjackets","year":2021,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BY2U2MmM2YjMtYjMxYS00OTAxLWExNGQtM2U0ZGFjNTM3MGI5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":7},{"title":"The Good Daughter","year":2026,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BNDk5MjI5ODMtZGNmZS00NjFmLTkwZjktOGFiMTQxMjcwMWQ3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":8},{"title":"Percy Jackson and the Olympians","year":2023,"rating":7,"poster":"https://m.media-amazon.com/images/M/MV5BMGUwOTQ0ZjMtYzA3NS00YWJiLWE3YzEtOGI1YzNkZGFlOWQ5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":9},{"title":"VisionQuest","year":2026,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BY2FlNjIxMDktMGYyZi00NjY3LWI4YjctYTcxNzc2MDUwYjZmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":10},{"title":"From","year":2022,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BNDAwNDljNWEtNWE1Zi00YjFlLWEzM2UtY2E3ZTM1MTcxMTcyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":11},{"title":"War","year":2026,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BMzEyOTg2YWItN2M1Mi00ZGJmLWJhOGUtMjhhZGVjNjIwNTkxXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":12},{"title":"12 12 12","year":2026,"rating":5.6,"poster":"https://m.media-amazon.com/images/M/MV5BN2JiOGUwZjgtYTk5Mi00YzIzLTgxMTYtNmYxNjY3YTZjNDYyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":13},{"title":"The Altruists","year":2026,"rating":6.2,"poster":"https://m.media-amazon.com/images/M/MV5BMDU0NTI4YzUtMjI2Yy00NjJhLTkzOGItZDI0ZDNmZWE1ZDA0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":14},{"title":"Slow Horses","year":2022,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMmM2NDhmYjktNTIzZC00YjIwLWE1ZmUtNzM1MTNiMTU2NjdjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":15},{"title":"Tulsa King","year":2022,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BZWQ2ZmFjM2UtZDI3My00ZWJiLWFlZTQtOWI4OGFiMmMzNWZiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":16},{"title":"Black Clover","year":2017,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZmZkZjNhMWMtM2U0Mi00MjdlLTk3NmMtMTMwZjgwOTJmODMzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":17},{"title":"Rivals","year":2024,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BZjA5ZDZkYTQtYzZjZi00YmRmLWIzNDItNTE2YjkwYmI4MjdhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":18},{"title":"The Mentalist","year":2008,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTQ5OTgzOTczM15BMl5BanBnXkFtZTcwMDM2OTY4MQ@@._V1_.jpg","type":"tv","rank":19},{"title":"East of Eden","year":2026,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BNmI2ODMyNjctZTA1MS00ODNhLWI3ZjAtMmE4MDE4OWRjMWZlXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":20},{"title":"The Gilded Age","year":2022,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMDVhNDIwNWYtZDIyNy00ODFlLWExYzItOWI4MTkwOGM5MzViXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":21},{"title":"3 Body Problem","year":2024,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BZTI4ZGFmMmItOTNjZS00ZDBiLWJlZGUtZjI0ZjIxOTM4MjQ1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":23},{"title":"The Terminal List","year":2022,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BYTFiZDQ1NWItODBkZS00ZjA1LThkNzUtY2M5Yzk2M2Y3ZDNkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":24},{"title":"Presumed Innocent","year":2024,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BNDk1MWM3NmItZmNjZS00ZmZkLTk1ZDAtZjFiN2FiZjczNmZhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":26},{"title":"Carrie","year":2026,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BZGQzZjIzZWUtZTg2My00YWE2LTk5M2MtMDk2NGRmZGNhMTU4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":27},{"title":"The Diplomat","year":2023,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMmY4YWMyOGItMzA1MC00ZjY0LWEyM2QtZWFmNGNhNDZlZjk5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":28},{"title":"Blade Runner 2099","year":2026,"rating":5.7,"poster":"https://m.media-amazon.com/images/M/MV5BOGQ0NWU2OTUtODcyZS00ZGIwLWJkMzAtODFjY2JmYjMyOGQwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":29},{"title":"The Gentlemen","year":2024,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMzM0YzFhMTYtYjZkNS00MWRmLTg2ZDgtY2MzYjQ5ODVmOTI1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":30},{"title":"Ted Lasso","year":2020,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BM2ZlYTU0YWUtMzY4OC00N2JkLTk1ZGQtN2UxNWJhMTBkMzM4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":31},{"title":"Honey","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BOTk0YzIyNjYtNjEwNS00YjFjLWE3NWYtYjNmYmUxNWM2OTFiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":32},{"title":"The Blue Road","year":2026,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BYTE2YjI4MDctMTY3YS00ODYyLTgwOTMtZmVkZDljZGQ3OWI1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":33},{"title":"Dexter","year":2006,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNTE5ZGI2N2UtYmFiMi00ZGIxLWI1ZTMtYWJkZDYxNDZiOTQwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":34},{"title":"Campus Drivers","year":2026,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BZTJmZmM1MjctNDE0Mi00Y2I3LWFmNGEtZDJlNWM0MjQ2YjVjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":35},{"title":"Yaga","year":2026,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BYTc1M2VmM2UtNGY3Yy00YmQ2LTljY2YtMjkxMGY2ZDNiMmYyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":36},{"title":"Supernatural","year":2005,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMDFmMGZmMGItNGRjNC00NjVjLWI5ODEtNzhjMTE5MmJhN2FkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":37},{"title":"Only Murders in the Building","year":2021,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BM2M4NjAzMDYtMTU5MS00MWRlLWFiNDEtNTY3OGE1NzdlYzBhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":38},{"title":"Stick","year":2025,"rating":7.3,"poster":"https://m.media-amazon.com/images/M/MV5BYjgyNTU3YzEtMzllZi00ZDhlLTljZDQtYjA5YzE2YzBmMWI0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":39},{"title":"Silo","year":2023,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BN2E5ODJmOTUtYTk0NS00NmFiLTk0MTgtZDRlNzE1YmExMjk4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":40},{"title":"Grey's Anatomy","year":2005,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BYTVjNWVhYTctMGJkMS00NWFjLWE2N2QtNmQ1Y2FhZDFkNzUwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":41},{"title":"The Rookie","year":2018,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BMTdmNjFlMjktZDI1ZC00MzMzLTkxZmItMzE0OTJkMDAwNzQ4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":43},{"title":"Harry Potter","year":2026,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BYTY4OGFjMjgtMTM5OS00NTE1LWE1MDAtZTlhY2E1OTcyNzBjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":44},{"title":"Cupertino","year":2026,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BMTYwYTdiNzctMDNiMi00YTY0LWI2ZjYtNmM3ZGIzM2U0ODI1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":45},{"title":"Nobody Wants This","year":2024,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BM2ExMmE3YTgtY2RmNC00ZWIzLWJlNGYtYmViNWVjM2Q1MjNjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":46},{"title":"Lioness","year":2023,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BZWE4OTM3NjgtM2ZlYS00NzllLTlkYmQtMjhiM2FjYzNiOTBiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":48},{"title":"Law & Order: Special Victims Unit","year":1999,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMTg3MzdiMTgtMDA0Yi00OGNhLWI5ODMtYzAxYWVjY2FlMGQ5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":49},{"title":"The Rainmaker","year":2025,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BNTc5YTljMWMtMmQ5Ni00NjA5LTg5ZjctMTdhYzI2YWUyOGI1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":50},{"title":"Below","year":2026,"rating":6.2,"poster":"https://m.media-amazon.com/images/M/MV5BYzRjZjU3NTktOTY5My00YTEzLTliYjAtMDNjYjhiN2MyYjllXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":51},{"title":"NCIS","year":2003,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BYjIxZTRjYWItMzE3ZC00OTU3LTljYzctZGMzYTkxMjk2NTE0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":52},{"title":"Will Trent","year":2023,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BYzI4ZmJhOGItY2UxMS00MjJhLThmZmYtZTQ3MmI3Nzk3YjE0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":53},{"title":"Reacher","year":2022,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BMmE0YTA3MTItMjhiNC00MGQ3LTllZDktNGNiZWY1OWFmNmM1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":54},{"title":"Crystal Lake","year":2026,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BYmQ1NzBhOWItZDRiNS00MjRlLTg5Y2EtMjI1Y2YyMDY2Y2VhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":55},{"title":"Stranger Things","year":2016,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BMjEzMDAxOTUyMV5BMl5BanBnXkFtZTgwNzAxMzYzOTE@._V1_.jpg","type":"tv","rank":56},{"title":"Ghosts","year":2021,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BOGUxMmFjMjYtODQ2ZS00YTNiLWFjNDktNTRhMzgyYjcyOTMyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":57},{"title":"The Walking Dead","year":2010,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BYWQwMGRhNGEtZTNhMy00MzVjLWJhMjItYjcwMDljMTkyNTg2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":58},{"title":"Widow's Bay","year":2026,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BZDBiMWZlMDQtNzkzMi00YzQzLTkwNTUtNzYwOGY3YmUxNDJjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":59},{"title":"The Chosen","year":2017,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BNjEzYTE2ODEtNzY5Zi00ZmVmLWEyYzEtYjdlZWU2NjcyYzMzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":60},{"title":"Raiders of the Lost Ark","year":1981,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BOGNhMjg2ZjgtYzk4Ni00MTViLTg1MmUtYzM2MDZiYjZlMmU3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":61},{"title":"Spider-Man: Into the Spider-Verse","year":2018,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_.jpg","type":"movie","rank":62},{"title":"The Lives of Others","year":2006,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BYjM1N2Q0YWEtN2E5MC00NDM3LTk2NTEtMTc1NTk5OTA5ZGIzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":63},{"title":"Sunset Boulevard","year":1950,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMTU0NTkyNzYwMF5BMl5BanBnXkFtZTgwMDU0NDk5MTI@._V1_.jpg","type":"movie","rank":64},{"title":"Witness for the Prosecution","year":1957,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNjRhNTQzMzQtMWViMi00ODQ1LTg0MTEtYWE4ZWZlYjM4YjJhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":65},{"title":"Paths of Glory","year":1957,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNmQ2NmI2ODYtMDQzNS00NzQyLTkzZjgtZmZlYTQ5MTc1OWU3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":66},{"title":"Inglourious Basterds","year":2009,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BODZhMWJlNjYtNDExNC00MTIzLTllM2ItOGQ2NGVjNDQ3MzkzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":67},{"title":"The Shining","year":1980,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNmM5ZThhY2ItOGRjOS00NzZiLWEwYTItNDgyMjFkOTgxMmRiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":68},{"title":"The Great Dictator","year":1940,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNDE3NmIzZjItMzNlMi00YWI0LWIzMTktMGRkMWE0ZDhiMmM5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":69},{"title":"Aliens","year":1986,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BN2ZiMmQ0YWItN2IwZS00Y2NhLWE0NzQtNGNiOGFjN2U4MWNmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":70},{"title":"High and Low","year":1963,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMGJiNzllYjktODAzNS00OGUzLTlmY2MtMjA2ZTZhYTY1OTc4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":71},{"title":"Avengers: Endgame","year":2019,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg","type":"movie","rank":72},{"title":"Good Will Hunting","year":1997,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNDdjZGQ5YzEtNTc2My00Mjc0LWFlMTctYzkwMzZlNzdiZWYzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":73},{"title":"12th Fail","year":2023,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNTE3OTIxZDYtNjA0NC00N2YxLTg1NGQtOTYxNmZkMDkwOWNjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":74},{"title":"Coco","year":2017,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMDIyM2E2NTAtMzlhNy00ZGUxLWI1NjgtZDY5MzhiMDc5NGU3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":75},{"title":"Toy Story","year":1995,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZTA3OWVjOWItNjE1NS00NzZiLWE1MjgtZDZhMWI1ZTlkNzYwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":76},{"title":"The Dark Knight Rises","year":2012,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_.jpg","type":"movie","rank":77},{"title":"Amadeus","year":1984,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMzc2MjM0NTMtOGY4NC00NzY1LWE2ODUtZjMzY2RhNGNkZDAyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":78},{"title":"Your Name.","year":2016,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjI1ODZkYTgtYTY3Yy00ZTJkLWFkOTgtZDUyYWM4MzQwNjk0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":79},{"title":"3 Idiots","year":2009,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":80},{"title":"Braveheart","year":1995,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNGMxZDBhNGQtYTZlNi00N2UzLWI4NDEtNmUzNWM2NTdmZDA0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":81},{"title":"Das Boot","year":1981,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNGU0MWZlMTUtM2Y3Ny00NGNmLWE5NmEtN2YxOWQzMGM3ZWYzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":82},{"title":"Princess Mononoke","year":1997,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZTcyN2Y0MDYtMGI1NC00MWQ1LWFhZGMtN2U4NTcxZGYyNjljXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":83},{"title":"Wildwood","year":2026,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BN2JjOGQ1OGMtZmUwYS00YmQ2LTllNzQtZjU2YjY1NzM2NzJjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":84},{"title":"Oldboy","year":2003,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTAwNzNjYWItZmI0Ni00ZTcyLWIwNWMtZjlmNGMxZTEyYTJmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":85},{"title":"Attack on Titan: The Last Attack","year":2024,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNzVjOWEwYjEtNDJhOC00YjUyLThjMWItMDQwZGY1ODM4YzI3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":86},{"title":"Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb","year":1964,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMjFjYzBlOTktMTI2OS00ZWVhLTgxMDUtNzAwODY2NmI3YTAzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":87},{"title":"The Odyssey","year":2026,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNTcyNmJlZmQtNDUwYy00NDBjLTg1NGQtYTY2Y2UxMWM3NmI1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":88},{"title":"American Beauty","year":1999,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMDI1MDE0OTMtMmI2MS00Yjc2LTg2MTItMWExYTg5NzA1OGUzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":89},{"title":"Capernaum","year":2018,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BYzEyMzQ1OTktZTljZi00OWQzLWE2ZmUtZjQyNzBjYjE1NTc0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":90},{"title":"Singin' in the Rain","year":1952,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMGQzZDFjZWUtZDU4ZS00ZjM3LTgyYmItYjA3YmIwYzRkZWY3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":91},{"title":"Once Upon a Time in America","year":1984,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMDQ0ZTg2OGUtZjMyOC00M2M5LThkMmItZmM2MmUzMmIxMWJhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":92},{"title":"Joker","year":2019,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":93},{"title":"Toy Story 3","year":2010,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyMw@@._V1_.jpg","type":"movie","rank":94},{"title":"Star Wars: Episode VI - Return of the Jedi","year":1983,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNWEwOTI0MmUtMGNmNy00ODViLTlkZDQtZTg1YmQ3MDgyNTUzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":95},{"title":"Come and See","year":1985,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNDlkZmVkZDAtZGFmMS00OWIzLWJkY2YtNWE5NjNhNjhiZGE3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":96},{"title":"Incendies","year":2010,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BYWFmMjdmNjctNzhhOC00ZmMzLTkwOGItMmVmZDU4MjE2MTYwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":97},{"title":"Requiem for a Dream","year":2000,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BN2ZlMjIzZjctYzA2My00ZWYyLWI4ZjctMGI2NWYyNzFiZjAwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":98},{"title":"Ikiru","year":1952,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BOGU1YTBlN2ItMDAxNy00NjM5LWE4MTAtNTBhZmY4ZTgzYTlkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":99},{"title":"The Hunt","year":2012,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTg2NDg3ODg4NF5BMl5BanBnXkFtZTcwNzk3NTc3Nw@@._V1_.jpg","type":"movie","rank":100},{"title":"Eternal Sunshine of the Spotless Mind","year":2004,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTY4NzcwODg3Nl5BMl5BanBnXkFtZTcwNTEwOTMyMw@@._V1_.jpg","type":"movie","rank":101},{"title":"The Apartment","year":1960,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNDdhMzVhOWQtNDU2Mi00ZmZmLWJiZDMtY2QxMjhjY2Y1ZTI5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":102},{"title":"Lawrence of Arabia","year":1962,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BYjY0YTQ1OTAtYjEyNy00NTQ4LThlMTQtM2QwYTVhYWFhNjU5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":103},{"title":"Heat","year":1995,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTkxYjU1OTMtYWViZC00ZjAzLWI3MDktZGQ2N2VmMjVjNDRlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":104},{"title":"Scarface","year":1983,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNDUzYjY0NmUtMDM4OS00Y2Q5LWJiODYtNTk0ZTk0YjZhMTg1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":105},{"title":"Up","year":2009,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNmI1ZTc5MWMtMDYyOS00ZDc2LTkzOTAtNjQ4NWIxNjYyNDgzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":106},{"title":"Reservoir Dogs","year":1992,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMmMzYjg4NDctYWY0Mi00OGViLWIzMTMtYWNlZGY5ZDJmYjk3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":107},{"title":"2001: A Space Odyssey","year":1968,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNjU0NDFkMTQtZWY5OS00MmZhLTg3Y2QtZmJhMzMzMWYyYjc2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":108},{"title":"Double Indemnity","year":1944,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BM2YwNjZlZDktNTlmNS00ODQwLWJmNmUtYmE1NTBhYjc1YTY5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":109},{"title":"Like Stars on Earth","year":2007,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZTI0ZGRiMDEtNGNjMS00MGU4LWI3OTktNzcxMDZmZTk3MTljXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":110},{"title":"North by Northwest","year":1959,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZWIzODI2OGItMzM0Ny00OGRmLTlkNmItMDQxMTFmMTk3YmQwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":111},{"title":"Full Metal Jacket","year":1987,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYWUzNzZkNzUtNDdiYy00Nzk5LTgxMmItNTk0MjRjNjdjNDA0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":112},{"title":"I Swear","year":2025,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNWQxYTMyZTktZDg5Yi00Y2YwLWI4YzQtMjkyYmYxNmFjYThmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":113},{"title":"A Separation","year":2011,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMDM0ZWRmMzctM2M5ZS00ZjU0LWIxN2MtNWNlNGY1ZDhjMDVhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":114},{"title":"Die Hard","year":1988,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMGNlYmM1NmQtYWExMS00NmRjLTg5ZmEtMmYyYzJkMzljYWMxXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":115},{"title":"Indiana Jones and the Last Crusade","year":1989,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNGIxNzQ0YzYtMjNmYi00YjBlLWFjNzEtNGE3ZGFmYTczM2MwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":116},{"title":"M","year":1931,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMzgwYTQwZTEtYjQ1Yi00MWFiLWIwMDctNWUxZmQ4NDVhMjJlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":117},{"title":"To Kill a Mockingbird","year":1962,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZTlkYWU4MGEtZmQyYi00OWEzLTgzY2EtYzVjOTEzYzAyNTk1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":118},{"title":"Amélie","year":2001,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BOTNmYzY0MWQtZGZmNy00Y2Y4LWFmMDQtMTZjYTdiYzEwZGQ2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":119},{"title":"Citizen Kane","year":1941,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYjk1ZDJlMmUtOWQ0Zi00MDM5LTk1OGYtODczNjFmMGYwZGVkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":120},{"title":"Vertigo","year":1958,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNzEyZTUxMWItMGVhYy00Y2NlLTljYTMtYzBmMzI1YmUyMDBkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":121},{"title":"The Sting","year":1973,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BM2E4MGZjOGItNzAwYy00MjU5LTliZTEtNTQ3YTUzNmUzMjE0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":122},{"title":"The Truman Show","year":1998,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNzA3ZjZlNzYtMTdjMy00NjMzLTk5ZGYtMTkyYzNiOGM1YmM3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":123},{"title":"The Wolf of Wall Street","year":2013,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_.jpg","type":"movie","rank":124},{"title":"A Clockwork Orange","year":1971,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTY3MjM1Mzc4N15BMl5BanBnXkFtZTgwODM0NzAxMDE@._V1_.jpg","type":"movie","rank":125},{"title":"1917","year":2019,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYzkxZjg2NDQtMGVjMy00NWZkLTk0ZDEtZWE3NDYwYjAyMTg1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":126},{"title":"Metropolis","year":1927,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjhjMGYyMjAtMzJkYy00NzhlLWIwY2MtMWQ2ODIxZDUyOGYyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":127},{"title":"Shutter Island","year":2010,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BN2FjNWExYzEtY2YzOC00YjNlLTllMTQtNmIwM2Q1YzBhOWM1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":128},{"title":"Snatch","year":2000,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYzk5NjJkMTQtN2IyNC00YWM5LTlhZmMtNGI3MWNhMTU1YTc4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":129},{"title":"Downfall","year":2004,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTU0NTU5NTAyMl5BMl5BanBnXkFtZTYwNzYwMDg2._V1_.jpg","type":"movie","rank":130},{"title":"L.A. Confidential","year":1997,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BODdiMjY1OGYtNDk0NC00NGQ1LWI4MDItOTJhMTM0YjE1YTAzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":131},{"title":"Green Book","year":2018,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNDU5YTNmMmItN2QxNy00OGQ0LTg5MTctNzFmYjEzZjcwN2UwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":132},{"title":"Dangal","year":2016,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_.jpg","type":"movie","rank":133},{"title":"Bicycle Thieves","year":1948,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjIzMzAyMzg1Nl5BMl5BanBnXkFtZTgwMzMyNzk0MTE@._V1_.jpg","type":"movie","rank":134},{"title":"Judgment at Nuremberg","year":1961,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNDc2ODQ5NTE2MV5BMl5BanBnXkFtZTcwODExMjUyNA@@._V1_.jpg","type":"movie","rank":135},{"title":"Jurassic Park","year":1993,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_.jpg","type":"movie","rank":136},{"title":"Batman Begins","year":2005,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMzA2NDQzZDEtNDU5Ni00YTlkLTg2OWEtYmQwM2Y1YTBjMjFjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":137},{"title":"Oppenheimer","year":2023,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":138},{"title":"Woman in the Dunes","year":1964,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BM2E1ZjY5MjItZTUxZS00NTI1LWEwMmEtODhlMDAyMzUyOTRmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":139},{"title":"For a Few Dollars More","year":1965,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNTRmOTcyYmYtMTIwNi00ZGYyLTk4YjYtZGJlZTgwZGY0NGQyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":140},{"title":"Firefly","year":2002,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BYzYyZWYzNzUtOWQ4Yi00Y2Q4LWJjZjgtZTllNjg2ZGM0MTcyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":41},{"title":"Death Note","year":2006,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":42},{"title":"Taskmaster","year":2015,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BY2RmNmM1YzAtOWJlMi00NTdiLWEwN2MtNDliNGI3NmUxMTk3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":43},{"title":"Frieren: Beyond Journey's End","year":2023,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BZTI4ZGMxN2UtODlkYS00MTBjLWE1YzctYzc3NDViMGI0ZmJmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":44},{"title":"Nathan for You","year":2013,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNDU5OTA3YWUtYTIxYi00MWEwLTljZDEtYjhiYjEwYmJhMGVlXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":45},{"title":"The Beatles: Get Back","year":2021,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BYmEzY2E0MDQtMTc3NS00OTM5LWIyMDMtMTliNThlOWQ5OWEyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":46},{"title":"Seinfeld","year":1989,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMmRjNjZjN2ItN2FkYi00ZDg0LWExN2EtMTU2ODUwNWU1M2NhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":47},{"title":"Cowboy Bebop","year":1998,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BMTU3ZTdiOGQtYmYwYy00OGM5LThmNjMtZGJmNTVlZjk1ZmEyXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":48},{"title":"True Detective","year":2014,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYjgwYzA1NWMtNDYyZi00ZGQyLWI5NTktMDYwZjE2OTIwZWEwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":49},{"title":"Dekalog","year":1989,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BZmUzZjk0NjEtOTFjMC00NDI2LTkwZmEtZWIxYjVjNDEwNWZiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":50},{"title":"Apocalypse: The Second World War","year":2009,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BZDQwMjdmZTctODU5MS00NDFmLWFmODYtZTUzMzAzOTFlNTMwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":51},{"title":"Fargo","year":2014,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMjMzMTIzMTUwN15BMl5BanBnXkFtZTgwNjE0NTg0MTE@._V1_.jpg","type":"tv","rank":52},{"title":"One Piece","year":1999,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":53},{"title":"Africa","year":2013,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNWIxM2MyYzItMzZkMC00YTI4LWI4M2UtNWNlYjk5MzU5YjY2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":54},{"title":"The West Wing","year":1999,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BY2I2Mzc0YjItN2I3MS00NjNjLWE5OWUtYmQzMjkxZjIwOGY5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":55},{"title":"Persona","year":2018,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BMjM0NWYyZDAtOTZjMS00OGZiLWE0MWEtYjdiNDhiYzJkYjE4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":57},{"title":"When Life Gives You Tangerines","year":2025,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BNDU5NTY2YjgtNGZjNy00MTk2LWExM2QtOTdlMjhjZTE5MTMxXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":58},{"title":"Friends","year":1994,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BOTU2YmM5ZjctOGVlMC00YTczLTljM2MtYjhlNGI5YWMyZjFkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":59},{"title":"When They See Us","year":2019,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMGU0MDIzZTAtYjBjZi00ZDQ1LThlYzctNWJkOWU4NTI5OWNkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":60},{"title":"It's Always Sunny in Philadelphia","year":2005,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZjkxZWUzNGEtNWFjZi00MDJmLWI2ODctMDRiZTdhY2RiNmZkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":61},{"title":"Vinland Saga","year":2019,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNDA3MGNmZTEtMzFiMy00ZmViLThhNmQtMjQ4ZDc5MDEyN2U1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":62},{"title":"Bleach: Thousand-Year Blood War","year":2022,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BMjgyM2QzMjAtOGZjOS00OGFkLTkxZGYtMDJjZGM5MzIzYmM3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":63},{"title":"Succession","year":2018,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYTY4YTVkY2QtMjRmOS00YzliLWIxOWQtMTdkOTVkN2UzODNmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":64},{"title":"TVF Pitchers","year":2015,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZDYxYTQxM2MtMDkxYi00ZjgzLTg0ODEtMWEzZjYzZTM5OGRiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":65},{"title":"BoJack Horseman","year":2014,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZmMwMDlkNTEtMmQzZS00ODQ0LWJlZmItOTgwYWMwZGM4MzFiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":66},{"title":"Last Week Tonight with John Oliver","year":2014,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZDM5YzVhYWYtMjUzMy00OTBhLThhYzAtNjEzN2IwMzk4ZWVlXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":67},{"title":"Curb Your Enthusiasm","year":2000,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZmFiZDY2ZDItZDliOC00Y2JhLTliMWYtODkzMTA0YmIwZDA3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":68},{"title":"Panchayat","year":2020,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZGMyYTNjMjUtM2IwMi00NGU0LWI3M2QtNTEzMWJmMTJmNTg4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":69},{"title":"Das Boot","year":1985,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZjkzZGM2MGMtN2NjNC00ZWIwLWE2NWItZTVlYmU2NDQ0MzczXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":70},{"title":"Monty Python's Flying Circus","year":1969,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZDkyZjUyOTUtYWI3Zi00YTJhLTk3MDMtY2Q2MGM1ZjFhNTRkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":71},{"title":"Fawlty Towers","year":1975,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BODM5YWE5NDAtZTU4MC00YWI0LThjMjItNTlhMTQ5Y2Y5NWJiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":72},{"title":"Dragon Ball Z","year":1996,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":73},{"title":"Gullak","year":2019,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZGE3NTA0MDQtZmM3NC00ZmUwLWJmODktMWZkNTczN2JiYzA0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":74},{"title":"Blackadder Goes Forth","year":1989,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BM2ZiODg3ZWQtMzcyMC00MTRhLWI2MjItNjk5OTdlOTRiMGRiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":75},{"title":"Dragon Ball Z","year":1989,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMTM4YmEzMjUtOWViNS00NTE0LTk2YmEtZjYwMGUyZDk5NjM4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":76},{"title":"Chappelle's Show","year":2003,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BNzgxYTFlMjYtMWM0MC00ZjQzLWJjMjUtNDZhNGE0Yzg2YmRjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":77},{"title":"Freaks and Geeks","year":1999,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNDk4MTRlZjMtYTMxYi00ZjdkLWEyYjYtZjg1NjBlMzY2MDIzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":78},{"title":"Reply 1988","year":2015,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BZDBiNDE1NzUtYmU0OS00YmUxLTljODUtOTczNDE3ZGQ0MmYzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":79},{"title":"Leyla and Mecnun","year":2011,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BNzQ4ZTMxM2UtYTY2MS00NjlmLTlmNmYtYWFmMjMyMzZmZjZkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":80},{"title":"The Empress","year":2022,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BYmU0NTk2YWQtOWM5MC00MGIwLWExYTgtYzY1ZGMxNzdlN2UzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":61},{"title":"This City Is Ours: A Crime Family Saga","year":2025,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BMmZiODM3NzgtZjcyNC00YWZjLTk3NjEtMDkxNTFiZWFiZWFkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":63},{"title":"The Remarried Empress","year":2026,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BODNlYWMxNjktZWQ2MS00ZmYyLWJjNTEtZjJiNDhjNmUyMTQzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":64},{"title":"Landman","year":2024,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNTQ1MzI1ZWYtNWMxMC00NmU4LTlmMjItZjY1NWMyYTdjMjM4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":66},{"title":"Frisco King","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BYTgzODVmNDYtOTkzYy00YTIwLWJjNmItYjliYTI5N2ZlYWUzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":67},{"title":"The Lowdown","year":2025,"rating":7.3,"poster":"https://m.media-amazon.com/images/M/MV5BNmY1ODQ3YzUtZGI4NC00ZTA0LWExMGItYThiYzQzODVhMzliXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":68},{"title":"Marshals","year":2026,"rating":6.2,"poster":"https://m.media-amazon.com/images/M/MV5BOTk4NThjNzgtMjVjNi00MjdjLWE1NDctMzRhNTI1Y2RiN2NkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":69},{"title":"Lupin","year":2021,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BMzk4MTc0NWUtZjk3Mi00ODkzLTlkYjItOWRhMTc5MmRiNjI0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":71},{"title":"Best Medicine","year":2026,"rating":6.8,"poster":"https://m.media-amazon.com/images/M/MV5BOWJhNTY2NzYtZDk2Yy00OTQzLWExZDUtNTYzMGNmNzZjNjkwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":72},{"title":"ChiaroScuro","year":2026,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BYjYxMGNhMWUtNzc4ZC00OTBmLWFhZGEtNTA4NjY3M2NiOTQ0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":73},{"title":"Tracker","year":2024,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BMmZlYjk1N2QtOWE2NS00MDk2LWE0ZmEtM2NiOGEzNzRiN2Y0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":74},{"title":"South Park","year":1997,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNTBlMzA3ZTUtODZjNi00NTM0LWExMjMtNjJhYzA3YTkwMWYwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":75},{"title":"The White Lotus","year":2021,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BZmM1MGM0MDQtZTAzNy00ZGJkLWI4MDUtNjBmMzdhYjhlM2QwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":76},{"title":"Severance","year":2022,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZDI5YzJhODQtMzQyNy00YWNmLWIxMjUtNDBjNjA5YWRjMzExXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":80},{"title":"The Day of the Jackal","year":2024,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BYmI3NDY1MGYtNTJmNy00NjA3LTk1OWUtM2IyN2M3MjFiMTZkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":81},{"title":"A Knight of the Seven Kingdoms","year":2026,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BYzg4M2U3YWMtMWY4MS00MzFkLTk2ZWQtOThiOGYxZDEyMGQ2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":82},{"title":"The Hunting Wives","year":2025,"rating":6.8,"poster":"https://m.media-amazon.com/images/M/MV5BMGNhMjZiYjgtYjVhYy00NGNjLTgyYTItNDA3NzVhYTBjYjRmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":83},{"title":"House of the Dragon","year":2022,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BOWU2ZDA0M2EtNWEyYy00MWUwLWI4NjAtYzkxMDFjYzZkNGFiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":84},{"title":"9-1-1","year":2018,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BYTllNGE4MjctZDI5Mi00ODEyLWFhNTUtZDUyYTBlMzMxYTBkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":85},{"title":"Dark Matter","year":2024,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BN2U4YWMyZTMtMmEzMy00Yzk0LThiNTctNjE0YTc5ZDZhZTk5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":86},{"title":"Black Mirror","year":2011,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BODcxMWI2NDMtYTc3NC00OTZjLWFmNmUtM2NmY2I1ODkxYzczXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":87},{"title":"Criminal Minds","year":2005,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BOGM2Zjk3ZTgtN2M4My00ZDJiLWI0MDQtYzM0ZDUxZjY1YTYwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":88},{"title":"Monster","year":2022,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BZjJkZmEzMTctYmUyMC00MzVjLWFiYzEtZGYzYmRjOWI5MTRkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":89},{"title":"Yellowstone","year":2018,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BZTYxYTdjZjEtNTc0My00NDU2LTkwZmQtNjhhNmJiMzQ3Zjc1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":90},{"title":"Phony","year":2026,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BNzgxNWM4M2ItZDA2OC00OWQ5LTgzMDctMmMwYzg1MWVkM2Q2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":91},{"title":"The Institute","year":2025,"rating":6.7,"poster":"https://m.media-amazon.com/images/M/MV5BNzNhYzM1ZDQtYzNiYi00Y2NhLWEyMDYtNDU4MGE1YzM0YWQ4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":92},{"title":"Mistletoe Murders","year":2024,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BMjYyNGEyMTMtNTQ1Mi00YWM0LWE1MjgtOGNlODU1MTkzYTZmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":93},{"title":"American Horror Story","year":2011,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BNTM3NTZjMDctYWQ3YS00NjQ4LWIwMjItNmIwZTlkM2U4NjRkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":95},{"title":"Line of Fire","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BYmQ2ZTc3ZTUtNzU3Zi00MjFiLTg2OTktZWM4YzM1Y2Y4NmI4XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":97},{"title":"Steel Ball Run: JoJo's Bizarre Adventure","year":2026,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BZDFmY2JjYmYtNjZhOC00ODJkLTliMjYtM2Y4YzBjMWE0ZGZjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":98},{"title":"Elsbeth","year":2024,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BOTcwYzc0M2QtM2NiYy00MWU1LWEwYmYtZGYzYWM4MTZjZmU1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":99},{"title":"Power","year":2014,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMTg0NDMyMzEzOF5BMl5BanBnXkFtZTgwNTIzODQxMjI@._V1_.jpg","type":"tv","rank":100},{"title":"The Hunger Games: Sunrise on the Reaping","year":2026,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BNjEzYTE2ODEtNzY5Zi00ZmVmLWEyYzEtYjdlZWU2NjcyYzMzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":1},{"title":"Guarding Stars","year":2026,"rating":6.1,"poster":"https://m.media-amazon.com/images/M/MV5BODcwOTdjZTItZDA5Zi00YzgwLTkwMmQtNTk2Zjc2ZDc1ZjlkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":2},{"title":"You Can See Everything","year":2026,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMDkwNGRiNjYtZTQ4MC00MWFhLWI3MjYtNzk1MDY2ZTNiY2Q4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":4},{"title":"Ebenezer","year":2026,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BY2Y0NWM2N2EtMjdkMS00NTc0LTg4NDctZmUyYTA4YWZlY2EwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":5},{"title":"Madden","year":2026,"rating":5.5,"poster":"https://m.media-amazon.com/images/M/MV5BOGQ0YzA4ZTAtZjlmYS00ZGU3LTg2MGItYmI2MzQ5MDY4YWE3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":6},{"title":"Steps","year":2026,"rating":6.8,"poster":"https://m.media-amazon.com/images/M/MV5BZTQyNjk2NmUtZWZlYi00ZDY4LWExYzgtNDY1ZGY3YTA2NDhlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":7},{"title":"I Play Rocky","year":2026,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZTk4NjRhZjgtODAxYS00OTE3LWFhZjEtNmIyNzhhZDE0NTA3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":8},{"title":"Heartland","year":2026,"rating":5.5,"poster":"https://m.media-amazon.com/images/M/MV5BYWEzOTg5ZWQtODE1Mi00NzFiLTllYWQtYzk4ZTQ0NjI4YzVjXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":9},{"title":"The End of Oak Street","year":2026,"rating":6.1,"poster":"https://m.media-amazon.com/images/M/MV5BZDQ1MDhmZWQtNjdhOS00MGE0LTkxMTItN2Q4NjIyYzUzZmRlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":10},{"title":"Ramayana","year":2026,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYWE4NWVmZjItN2Y0ZC00YmMzLThhNWEtM2VkZjA3MmFlNjdmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":11},{"title":"The Hunger Games","year":2012,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BMWI1OGM4YjQtNmIxNi00YmE2LWJkNTAtY2Q0YjU4NTI5NWQyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":12},{"title":"Wild Horse Nine","year":2026,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BOTlkOGFlYWYtN2VlNC00NjNhLWIxYmMtNDVhZTQ4YmQ4ZTdiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":13},{"title":"The Hunger Games: The Ballad of Songbirds & Snakes","year":2023,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BZDk2YjNhYzEtYzg2ZC00OWEwLWJhYzgtMGUzMWVjNDFmYzI5XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":14},{"title":"Heart of the Beast","year":2026,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BMDVlMTRhMjgtMjdmZi00NjJhLWExMmYtODExNWJkZGZjNjdhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":15},{"title":"Obsession","year":2025,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BYzc1NWUwMDgtNGZlMS00ZmYzLWIzMzktNmMxMmY1MTUzNWExXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":16},{"title":"Avengers: Doomsday","year":2026,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZmE1ODE1ZTUtNzc4OS00NmFhLTlkMTYtOGE5OThhNTczOGIyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":17},{"title":"Resident Evil","year":2026,"rating":7.4,"poster":"https://m.media-amazon.com/images/M/MV5BOGZjZWI1NTItOGUwZC00YWZkLWIxZWEtNzE2ZTIxODdjNmZmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":18},{"title":"Primetime","year":2026,"rating":6.8,"poster":"https://m.media-amazon.com/images/M/MV5BMTcyZGI2NWQtOTU3NS00NTEyLTliNDItNTQyNmFkMGZmZGQzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":19},{"title":"The Further Mis-Adventures of Cliff Booth","year":2026,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BMDgzOWExNGMtOWVhNy00ZGVlLTg1MDQtODA4NWFjOTM5MzE1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":21},{"title":"Godzilla Minus Zero","year":2026,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BYzY2OWFhMTgtODJhMi00NDIyLWIzNTQtYjc4MjE4YTBjYzllXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":22},{"title":"The Hunger Games: Catching Fire","year":2013,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BMTAyMjQ3OTAxMzNeQTJeQWpwZ15BbWU4MDU0NzA1MzAx._V1_.jpg","type":"movie","rank":23},{"title":"Spider-Man: Brand New Day","year":2026,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BOWNjYWM3NWItOGE0ZS00MWRjLThiZWEtYjc4ZmNmMmU5ZTVmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":24},{"title":"How to Rob a Bank","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BYzMzZGQ1MDQtOWI1Ny00YTE3LTg0ZmQtZTM0MTcxOTZlZjY2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":25},{"title":"Focker In-Law","year":2026,"rating":6.3,"poster":"https://m.media-amazon.com/images/M/MV5BOGI0NjhmMmEtNDAxZC00MDFjLThlNzUtYTUwMDkzMjMxNGIzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":26},{"title":"Tony","year":2026,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BNDc1NGEyMzAtZWNiNC00MDY0LTg2NmYtZWIxZmM0NTNhNjc0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":27},{"title":"Project Hail Mary","year":2026,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNjBlZGEyMzAtNzBjZS00N2FhLThhMjgtY2IxYTU3Mzc2NDQwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":28},{"title":"Artificial","year":2026,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BZTdjNjkyZjItOGYzOS00NjRiLWEzMWItMWViMTM4ZDA2ZDViXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":29},{"title":"Home Alone","year":1990,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BNzNmNmQ2ZDEtMTc1MS00NjNiLThlMGUtZmQxNTg1Nzg5NWMzXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":30},{"title":"The Invite","year":2026,"rating":7.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjI0MzJjMjctNmQzZi00Y2U4LWEwZGItMmE3NDUzNzk1YzY3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":31},{"title":"Remain","year":2026,"rating":5.3,"poster":"https://m.media-amazon.com/images/M/MV5BMjZhOTkzM2YtMmM3MS00ODkyLWEyNTAtNGExMzRjOTQ0NGIxXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":32},{"title":"Other Mommy","year":2026,"rating":5.3,"poster":"https://m.media-amazon.com/images/M/MV5BOGUyODYyYTctMmY0Mi00ZWIwLThjYWItZDJmODY4NGU1YjY1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":33},{"title":"The Nightingale","year":2027,"rating":6.3,"poster":"https://m.media-amazon.com/images/M/MV5BZWZlY2YyN2EtNjU5Ni00Y2U3LWJhNmMtZjNhZjk4ZjYzYmQxXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":34},{"title":"A Talent for Murder","year":2026,"rating":6.3,"poster":"https://m.media-amazon.com/images/M/MV5BOWI2M2I1OTItMWYwMC00N2I0LWFkMDUtNjZhNWZmYmQ0MzI1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":35},{"title":"Clayface","year":2026,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BMjNlMjM4NTAtYjE5YS00ZGYyLWEyMTYtNjFlMmIxZDEzYjhhXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":36},{"title":"Ghost Soldier","year":2026,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BZDM4MzMxZGUtZjE3Yi00YzE3LTlkNDktNWQ1MmEwMmZiZDEyXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":37},{"title":"Verity","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BZmE0OWRiNzktY2MwMy00YzQ5LWFkMzctNjI1ZWQ1NTRiZGM3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":38},{"title":"A Dog's Perfect Christmas","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BMWYzMGYxZjgtZjc2Yy00YzQ2LThhMWItZmU5Y2FjNjRkYjRmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":39},{"title":"Wicker","year":2026,"rating":7.3,"poster":"https://m.media-amazon.com/images/M/MV5BODliMTEzMTUtOGFlZS00NTgxLThjODEtMzcwNTE1OWE5Mzg2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":40},{"title":"Perfect Liars","year":2026,"rating":5.3,"poster":"https://m.media-amazon.com/images/M/MV5BOTM4ZWUwODYtMDVlNC00Njc3LThkZDAtZDA4NTU5YzliYWZjXkEyXkFqcGc@._V1_QL75_UY133_CR8","type":"movie","rank":41},{"title":"The Hunger Games: Mockingjay - Part 1","year":2014,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BMTcxNDI2NDAzNl5BMl5BanBnXkFtZTgwODM3MTc2MjE@._V1_.jpg","type":"movie","rank":42},{"title":"Backrooms","year":2026,"rating":6.7,"poster":"https://m.media-amazon.com/images/M/MV5BYzQyYjZmMjctMzIyZi00MDI0LWJhNGQtMzQ3MTFlNDgwNGM5XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":43},{"title":"The Comeback King","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BZjk2MTgzYzMtZmMzNC00YTQzLWIxYzEtZmJmOGZjZDg0ZGZjXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":44},{"title":"The Last Temptation of Becky","year":2026,"rating":5.4,"poster":"https://m.media-amazon.com/images/M/MV5BZDk0YWVhNzItNDE3Zi00NTlhLWI4ZjYtZTAyYjdjNTlhZTZkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":45},{"title":"Gentle Monster","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BZmU1MWE5MjUtZTE3Ni00NGYzLWIyZTktN2E3ZGNlZjRhMTk2XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":46},{"title":"The Drama","year":2026,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BMTcwOGZhYmItYTg3ZS00NjUwLWJiMmQtMjU5YjEwYWY0NmNkXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":47},{"title":"The Batman","year":2022,"rating":7.1,"poster":"https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":48},{"title":"Paper Tiger","year":2026,"rating":7.8,"poster":"https://m.media-amazon.com/images/M/MV5BMWRlNDNmNGQtY2ExMy00OWI4LTllNWQtZjA5YWQzZmNlYmI4XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":49},{"title":"The Man with the Bag","year":2026,"rating":9.3,"poster":"https://m.media-amazon.com/images/M/MV5BMmEwZTE2MGMtZmFhZi00ZmJjLWI5YzYtYjg5ODk3M2RjYzhkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":51},{"title":"Never Surrender","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BNWJhZDdmZDEtNDRlYi00NjFjLThhZDEtMDc4ZjJiMzMyM2FlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":52},{"title":"Disclosure Day","year":2026,"rating":6.4,"poster":"https://m.media-amazon.com/images/M/MV5BZDVkYjkxMzMtZjEzYS00N2ZmLTg1YzQtN2NiNmQwYTkxNzhiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":53},{"title":"The Hunger Games: Mockingjay - Part 2","year":2015,"rating":6.6,"poster":"https://m.media-amazon.com/images/M/MV5BNjQzNDI2NTU1Ml5BMl5BanBnXkFtZTgwNTAyMDQ5NjE@._V1_QL75_UX90_CR0","type":"movie","rank":54},{"title":"Insidious: Out of the Further","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BMTY4YjM1OGItMDlmMi00OTU1LWEzM2MtZGMyZTQ1NzhiM2VhXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":55},{"title":"Hexed","year":2026,"rating":6.7,"poster":"https://m.media-amazon.com/images/M/MV5BOWM2YjUxMGUtMWNmYi00N2ZjLWI3MWEtMDJjNWQ0ZmYzMmYwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":56},{"title":"The Cat in the Hat","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BZmJhNzk4OGMtOTlmNC00ODAxLWFkYjYtY2RhYWVmNDg5YmViXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":58},{"title":"The Beast","year":2026,"rating":4.4,"poster":"https://m.media-amazon.com/images/M/MV5BOTNmMTRlNTItYWExMC00ZDRjLWI1ZWItOGRlNGJhMDE0NTQ0XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":59},{"title":"Casino Royale","year":2006,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BMWQ1ZDM4NDktMWY0NC00MjcxLWJlMDMtNmE2MGVhYzRjMWQ0XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":60},{"title":"Dune","year":2021,"rating":8,"poster":"https://m.media-amazon.com/images/M/MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":61},{"title":"La bola negra","year":2026,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYTY5NWVlOGYtYWIyYi00OGMwLTk2ZWItYTRlZWU5NDU0ZWYxXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":62},{"title":"Motor City","year":2025,"rating":5.7,"poster":"https://m.media-amazon.com/images/M/MV5BZGFmNTJkNzctNDc2Zi00ZWMxLWIzNzktNDQxMzU3ZGVkZTRjXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":63},{"title":"Rocky","year":1976,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BZDEyY2M2MGMtYjg5OC00ZWFjLWFkZDQtNmQzZTdiYmYzZTBkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":64},{"title":"Animals","year":2026,"rating":5.7,"poster":"https://m.media-amazon.com/images/M/MV5BZmY3MmZiZjctOTgyYy00OGIxLTkwMDUtNDU3MGNkMGI3YWJlXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":65},{"title":"The Dog Stars","year":2026,"rating":6.2,"poster":"https://m.media-amazon.com/images/M/MV5BOThjZGM1Y2QtYTZmOS00NGE3LTk0MjEtMWM2Y2QyM2VkMmE3XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":66},{"title":"Allen","year":2026,"rating":5.3,"poster":"https://m.media-amazon.com/images/M/MV5BNjBlZGEyMzAtNzBjZS00N2FhLThhMjgtY2IxYTU3Mzc2NDQwXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":67},{"title":"Club Kid","year":2026,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BNTNlYTY0NDgtYjc2Ny00YjU2LWFkYTEtMThlODc5MDFjNDBkXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":68},{"title":"The Housemaid","year":2026,"rating":6.7,"poster":"https://m.media-amazon.com/images/M/MV5BNjZiYjg3YzEtZTkwOS00MWYzLTgxODctNmNhMWU2MTI2YmVjXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":69},{"title":"Hunting Season","year":2025,"rating":5.9,"poster":"https://m.media-amazon.com/images/M/MV5BNTJmN2E2YTYtNDc2Ni00ZjZlLWIzMjEtMjgyMzY2ZWU2YjRlXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":71},{"title":"The Gospel of Christmas","year":2026,"rating":5.5,"poster":"https://m.media-amazon.com/images/M/MV5BODEzYWUyMTItZWUzYi00YWE1LTg2NjItYTk2Y2RmMGJjYzdlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":72},{"title":"The Christmas Switch","year":2026,"rating":5.4,"poster":"https://m.media-amazon.com/images/M/MV5BMDg1MzA0YTktNDZlNy00YWQ1LThiOTMtZDdmOGY0NWI1Mjg5XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":73},{"title":"Drummer Boy","year":2026,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BMjBkOGM3ZjMtYjcxMy00ZDAzLTllYTgtYjMxOTJjNTVjNTM0XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":74},{"title":"Street Fighter","year":2026,"rating":6,"poster":"https://m.media-amazon.com/images/M/MV5BYjhlN2EyNGUtY2U4YS00ZTQ3LTg0NTgtNGIxZmVhMDlmMjIyXkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":75},{"title":"Sense and Sensibility","year":2026,"rating":7.2,"poster":"https://m.media-amazon.com/images/M/MV5BNzNmM2E0OWItZWU2MC00M2I3LWEyZTQtYWIyYmZhOGEyOTY1XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":77},{"title":"Once Upon a Time in... Hollywood","year":2019,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BMzMzNmViNjYtN2ViNi00NDM3LWFlMmItNDYyMGIzY2EzZjE2XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":78},{"title":"Being Heumann","year":2026,"rating":6.9,"poster":"https://m.media-amazon.com/images/M/MV5BYTgyNTZmNTItZjYxOS00Nzk0LWE4MGMtZWE1M2ZkZTk0MmU2XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":79},{"title":"Hope","year":2026,"rating":6.5,"poster":"https://m.media-amazon.com/images/M/MV5BZjE3ZDI0MmItMDIyMC00NzU2LTk2OTQtZTUxYTlkMjlkNmY3XkEyXkFqcGc@._V1_QL75_UX90_CR0","type":"movie","rank":80},{"title":"Pride and Prejudice","year":1995,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYzNkMjRmZGMtODg1Ni00MjIxLWI4MTYtOGEwM2YyMmZiMjUzXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":81},{"title":"Twin Peaks","year":1990,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMTExNzk2NjcxNTNeQTJeQWpwZ15BbWU4MDcxOTczOTIx._V1_.jpg","type":"tv","rank":82},{"title":"Narcos","year":2015,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNzQwOTcwMzIwN15BMl5BanBnXkFtZTgwMjYxMTA0NjE@._V1_.jpg","type":"tv","rank":83},{"title":"I, Claudius","year":1976,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZmIwMjNkMzMtZDM0Ny00YjVkLTkzNDQtYWFiNmQxOTc3MDZmXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":84},{"title":"Berserk","year":1997,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BMzEzMzhkNDgtY2Q0YS00MDk0LTg0YzItODY5ZjNjMDc4ODI3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":86},{"title":"Kota Factory","year":2019,"rating":9,"poster":"https://m.media-amazon.com/images/M/MV5BY2U5MjY1NWEtZDI2MS00NTlhLWEyODQtYzE0MzY3NDUyNzE3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":87},{"title":"Steins; Gate","year":2011,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":88},{"title":"My Mister","year":2018,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNmI5MWJiOGQtZDk0Yy00ZDg1LWE3MjQtNGVmNzAxYmEzNmExXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":89},{"title":"Over the Garden Wall","year":2014,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BOTA2MTdhZmItODM3NS00ZmFlLWE4YWYtOWYxODBmNGU5YjRjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":90},{"title":"Peaky Blinders","year":2013,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BOGM0NGY3ZmItOGE2ZC00OWIxLTk0N2EtZWY4Yzg3ZDlhNGI3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":92},{"title":"Six Feet Under","year":2001,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BY2Q0YTQ4NGItMDc2YS00M2VhLTg1ZmUtNDVkMWM1MWJlNjc0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":93},{"title":"Monster","year":2004,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYzU2MWQ5NGQtYmNlMC00ZjJkLWJmODItZDM5MDM3YmUyMWJkXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":94},{"title":"Dark","year":2017,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMTUzNjQ2MTY5NV5BMl5BanBnXkFtZTgwOTAzNTQxNDM@._V1_.jpg","type":"tv","rank":96},{"title":"Rome","year":2005,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMGQ0M2YxMGEtMDQ2MC00NGEwLTliMTQtODVkYWZkNDFkM2Y3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":97},{"title":"Naruto: Shippuden","year":2007,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":98},{"title":"Oz","year":1997,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMjI1ZGJmMGYtYWE1YS00NDAyLThmNGItZWNjZmFiODkxZDUwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":99},{"title":"The Grand Tour","year":2016,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BOGQ1M2Y4ZjMtNWRiNS00YTUzLTkxMzEtZjgzYmZjMGVlMzY5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":100},{"title":"Invincible","year":2021,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BZGM5MmM2ZDAtMzBjNS00NjMxLWE4ZTMtNzFjMWMxYzU2ZThjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":101},{"title":"The Shield","year":2002,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BN2Y2NzUzZjItNjNjYy00ZjA0LTllYWEtZGE2NjY0NDg1YzRlXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":102},{"title":"Downton Abbey","year":2010,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BYzgzNDVjNjgtNzQxZS00N2E2LTkxNjgtNjIzMGZiM2UwYWQ2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":103},{"title":"Battlestar Galactica","year":2004,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNmMzYzdmNWMtM2ZmMi00Y2E2LWI5ZTMtYWJlNmJiMDgyYWRiXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":104},{"title":"Fleabag","year":2016,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMjA4MzU5NzQxNV5BMl5BanBnXkFtZTgwOTg3MDA5NzM@._V1_.jpg","type":"tv","rank":105},{"title":"Star Trek: The Next Generation","year":1987,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMmNiNTQ2YzYtODBjYy00ZWMwLTlmNWMtYWE1NTQ2ZTYyZmMwXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":106},{"title":"Mad Men","year":2007,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BYTNjNjc5OWQtYjMxNC00MzEwLWIxM2UtNjU3NzhkNjZmNGI3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":108},{"title":"Peep Show","year":2003,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNmQ0MGMwNjMtNmEyMC00OTA2LTg4YTEtNjBhNjNkYTgzMmZlXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":109},{"title":"X-Men '97","year":2024,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BZDE0Zjk5OGYtZTk3OC00ZDZhLWE2NGQtNzc3NmJhNjljYzY5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":110},{"title":"Still Game","year":2002,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNzlkNmM1YTAtZTVhNS00ODhlLTg2MGUtYTU3NDMxYWZiZjI2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":111},{"title":"Blue Eye Samurai","year":2023,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BY2E4ZGIwZWYtMGRiMS00NGI2LTgwYzAtZGY5NGVhNzY3Yjk0XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":112},{"title":"Mahabharat","year":1988,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BYzZiY2QyNTMtNTMzMi00ODZkLWEwNWItYmJiM2MyNWJmY2Q5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":113},{"title":"The Simpsons","year":1989,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNTU2OWE0YWYtMjRlMS00NTUwLWJmZWUtODFhNzJiMGJlMzI3XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":114},{"title":"Justice League Unlimited","year":2004,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BYjBmYjE5ZmMtYTdlMi00MDgyLThlNjUtZDUzMGMzYWZkMWRjXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":115},{"title":"House","year":2004,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BMjgxYjAwNmMtYTAwZC00YmQxLWJlOTMtMWM0NGJmNDE0YmI2XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":116},{"title":"Code Geass: Lelouch of the Rebellion","year":2006,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNTk4MWYwNmUtODFjNC00NWJhLWExNGYtMGU4YmRlNzEwOTY1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":117},{"title":"The Adventures of Sherlock Holmes","year":1984,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNjg3NjY5NGUtZTlkNS00NGE2LWJhMTAtZTlkZDgzZDBhOWY1XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":118},{"title":"Fighting Spirit","year":2000,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BN2UzMmM5NTQtYjUxYy00OWVjLTkwOWMtYzFhOGQxN2VlZjI5XkEyXkFqcGc@._V1_.jpg","type":"tv","rank":119},{"title":"Line of Duty","year":2012,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BZTE4OGI5Y2ItYmEwYi00YjE0LTk1M2EtZjI4NzM1ZjdjODcxXkEyXkFqcGc@._V1_.jpg","type":"tv","rank":120},{"title":"There Will Be Blood","year":2007,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjAxODQ4MDU5NV5BMl5BanBnXkFtZTcwMDU4MjU1MQ@@._V1_.jpg","type":"movie","rank":141},{"title":"Hamilton","year":2020,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BYTc3MWIyMzAtMTZmNC00YmNjLWIyZTgtMmU4NjZkYzZkOThkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":142},{"title":"Some Like It Hot","year":1959,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZTllZDYyNjEtY2RmMS00NmJhLWI4ODAtMTQ0NWFiZTJhZjA0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":143},{"title":"Taxi Driver","year":1976,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZDNhMGYwM2UtMTdlZS00MGQ1LWI2YzAtODY5YWI1MjYyNzRmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":144},{"title":"The Father","year":2020,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYzUxMDAyMDAtNzIyZi00OGQ1LTllMjEtYzRjOThkZTUxNTliXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":145},{"title":"The Sixth Sense","year":1999,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZWQ2OTY0M2UtMTQxNC00MmIzLTllNDQtNDQ0MTQyYzI2M2ZiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":146},{"title":"All About Eve","year":1950,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTY2MTAzODI5NV5BMl5BanBnXkFtZTgwMjM4NzQ0MjE@._V1_.jpg","type":"movie","rank":147},{"title":"The Kid","year":1921,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNjkxMzY1NTQtN2YwOS00NmIwLTlkNTMtMjNkMzk1ZTk3ZDU2XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":148},{"title":"Ran","year":1985,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZDk2NDY5YjktMjEyMC00OTJhLTkzM2EtY2Q4Y2RjYzc2Yjk4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":149},{"title":"The Thing","year":1982,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYTA3NDU5MWEtNTk4Yy00ZDNkLThmZTQtMjU3ZGVhYzAyMzU4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":150},{"title":"Prisoners","year":2013,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTg0NTIzMjQ1NV5BMl5BanBnXkFtZTcwNDc3MzM5OQ@@._V1_.jpg","type":"movie","rank":151},{"title":"Casino","year":1995,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMDRlZWZjZjYtYzY2NS00ZWVjLTkwYzAtZTA2ZDAzMGRiYmYwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":152},{"title":"No Country for Old Men","year":2007,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMjA5Njk3MjM4OV5BMl5BanBnXkFtZTcwMTc5MTE1MQ@@._V1_.jpg","type":"movie","rank":153},{"title":"Top Gun: Maverick","year":2022,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":154},{"title":"Kill Bill: Vol. 1","year":2003,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZmMyYzJlZmYtY2I3NC00NjAyLTkyZWItZjdjZDI1YTYyYTEwXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":155},{"title":"Pan's Labyrinth","year":2006,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BOTc1NTAxMWItMWFlNy00MmU2LTkwMTMtNzMwOTg5OTQ5YTFiXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":156},{"title":"Unforgiven","year":1992,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNmZmMzM3YWMtZjg5Yi00M2MxLTg3ZGItNGU4YjQxNDAxM2Q4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":157},{"title":"A Beautiful Mind","year":2001,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYjgzNjFkMmItOGJhNi00NWM3LWJlYTUtNDExMGQ3ZTI3NjJkXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":158},{"title":"Howl's Moving Castle","year":2004,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTY1OTg0MjE3MV5BMl5BanBnXkFtZTcwNTUxMTkyMQ@@._V1_.jpg","type":"movie","rank":159},{"title":"The Treasure of the Sierra Madre","year":1948,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BOWM1YjFmODEtMWNhMC00YmI1LWI0Y2EtYzg0YTBhZWI4ODE3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":160},{"title":"Klaus","year":2019,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BZDA4ODhlMzctNGRmYi00NmViLTkxZGYtZjRkNGQ5YzYwYWVlXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":161},{"title":"Finding Nemo","year":2003,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTc5NjExNTA5OV5BMl5BanBnXkFtZTYwMTQ0ODY2._V1_.jpg","type":"movie","rank":162},{"title":"The Elephant Man","year":1980,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMGE2MzViYzEtZDFmOC00YmViLWFkZTQtYmI2NmI3NDJjMDc0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":164},{"title":"Yojimbo","year":1961,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYzFkODA1N2QtY2UyMC00NTMwLWEyNzctMmE3YjIzNzE1MzY4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":165},{"title":"The Great Escape","year":1963,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMDRhNmJjMzEtMWU5MC00YmEyLTg3ZmYtNzYxZTI1ZGU4ZjI1XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":166},{"title":"Demon Slayer: Kimetsu No Yaiba Infinity Castle","year":2025,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BOGQ3YWUzYjEtMTJiYy00ZjQ0LWI0YjktYjhiNGVhNGExYTM3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":167},{"title":"Monty Python and the Holy Grail","year":1975,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BYWY4YmUzZmUtMzQ0ZS00N2Y2LWJlODQtN2IwMDc1MWQwMmU3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":168},{"title":"Dial M for Murder","year":1954,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BZmYzNDgzYjgtNmU3Ny00YzUxLWE3OWUtMjIxZmNkYTVhNDZmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":169},{"title":"The Secret in Their Eyes","year":2009,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTgwNTI3OTczOV5BMl5BanBnXkFtZTcwMTM3MTUyMw@@._V1_.jpg","type":"movie","rank":170},{"title":"Gone with the Wind","year":1939,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BYmYxZTE3YzMtYmE2Yy00NmFlLTkzYTAtYTAzN2IzNDFkN2E0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":171},{"title":"Lock, Stock and Two Smoking Barrels","year":1998,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMmY1M2M5ZmMtYzllZC00YzAxLTk4MjktZDJkNjA1MTUwMGQ4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":172},{"title":"Catch Me If You Can","year":2002,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMTY5MzYzNjc5NV5BMl5BanBnXkFtZTYwNTUyNTc2._V1_.jpg","type":"movie","rank":173},{"title":"Chinatown","year":1974,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BNmRmZTE0NmUtZjhiZi00MzQ3LTk3ZjctN2Q3ODYzY2U3MDk3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":174},{"title":"V for Vendetta","year":2005,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BZDEwOTRjNjgtOGY0MC00NGYxLWFmYmQtNjc1ZjVhMTc0OWUxXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":175},{"title":"Dead Poets Society","year":1989,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BMDYwNGVlY2ItMWYxMS00YjZiLWE5MTAtYWM5NWQ2ZWJjY2Q3XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":176},{"title":"Inside Out","year":2015,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@._V1_.jpg","type":"movie","rank":177},{"title":"Harry Potter and the Deathly Hallows: Part 2","year":2011,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BOTA1Mzc2N2ItZWRiNS00MjQzLTlmZDQtMjU0NmY1YWRkMGQ4XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":178},{"title":"Trainspotting","year":1996,"rating":8.1,"poster":"https://m.media-amazon.com/images/M/MV5BYmVkNGJkMzQtYWQwOS00OTZmLThjODQtZjNjNzllYzRiNTE0XkEyXkFqcGc@._V1_.jpg","type":"movie","rank":179},{"title":"The Best of Youth","year":2003,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BYzcxMTE2YjUtMzIyMy00NDNjLWE3ZWYtODQzYmNhNDVhNDZmXkEyXkFqcGc@._V1_.jpg","type":"movie","rank":180}],"anime":[{"title":"Shingeki no kyojin","year":2013,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_.jpg","id":"tt2560140","type":"tv","url":"https://www.imdb.com/title/tt2560140/","anime":true,"alias":"Attack on Titan"},{"title":"Hagane no renkinjutsushi","year":2009,"rating":9.1,"poster":"https://m.media-amazon.com/images/M/MV5BMzNiODA5NjYtYWExZS00OTc4LTg3N2ItYWYwYTUyYmM5MWViXkEyXkFqcGc@._V1_.jpg","id":"tt1355642","type":"tv","url":"https://www.imdb.com/title/tt1355642/","anime":true,"alias":"Fullmetal Alchemist: Brotherhood"},{"title":"One Piece: Wan pîsu","year":1999,"rating":9.0,"poster":"https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_.jpg","id":"tt0388629","type":"tv","url":"https://www.imdb.com/title/tt0388629/","anime":true,"alias":"ONE PIECE"},{"title":"Hunter x Hunter","year":2011,"rating":9.0,"poster":"https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_.jpg","id":"tt2098220","type":"tv","url":"https://www.imdb.com/title/tt2098220/","anime":true},{"title":"Vinland Saga","year":2019,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BNDA3MGNmZTEtMzFiMy00ZmViLThhNmQtMjQ4ZDc5MDEyN2U1XkEyXkFqcGc@._V1_.jpg","id":"tt10233448","type":"tv","url":"https://www.imdb.com/title/tt10233448/","anime":true},{"title":"Kaubôi bibappu","year":1998,"rating":8.9,"poster":"https://m.media-amazon.com/images/M/MV5BMTU3ZTdiOGQtYmYwYy00OGM5LThmNjMtZGJmNTVlZjk1ZmEyXkEyXkFqcGc@._V1_.jpg","id":"tt0213338","type":"tv","url":"https://www.imdb.com/title/tt0213338/","anime":true,"alias":"Cowboy Bebop"},{"title":"Dragon Ball Z","year":1996,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_.jpg","id":"tt0214341","type":"tv","url":"https://www.imdb.com/title/tt0214341/","anime":true},{"title":"Steins;Gate","year":2011,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_.jpg","id":"tt1910272","type":"tv","url":"https://www.imdb.com/title/tt1910272/","anime":true},{"title":"Monster","year":2004,"rating":8.8,"poster":"https://m.media-amazon.com/images/M/MV5BYzU2MWQ5NGQtYmNlMC00ZjJkLWJmODItZDM5MDM3YmUyMWJkXkEyXkFqcGc@._V1_.jpg","id":"tt0434706","type":"tv","url":"https://www.imdb.com/title/tt0434706/","anime":true},{"title":"Gintama","year":2005,"rating":8.7,"poster":"https://m.media-amazon.com/images/M/MV5BNTMzNjE0N2ItNjFiYi00NmIzLTk1MzMtZWFjNThjMzI5MTJlXkEyXkFqcGc@._V1_.jpg","id":"tt0988818","type":"tv","url":"https://www.imdb.com/title/tt0988818/","anime":true},{"title":"Sen to Chihiro no kamikakushi","year":2001,"rating":8.6,"poster":"https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_.jpg","id":"tt0245429","type":"movie","url":"https://www.imdb.com/title/tt0245429/","anime":true,"alias":"Spirited Away"},{"title":"Jujutsu Kaisen","year":2020,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMjBlNTExMDAtMWZjZi00MDc5LWFkMjgtZDU0ZWQ5ODk3YWY5XkEyXkFqcGc@._V1_.jpg","id":"tt12343534","type":"tv","url":"https://www.imdb.com/title/tt12343534/","anime":true},{"title":"Hotaru no haka","year":1988,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BNTY5MmE2OGMtN2IxNC00MDY4LTkwMGEtZDUzOTYyNWE0ZTNjXkEyXkFqcGc@._V1_.jpg","id":"tt0095327","type":"movie","url":"https://www.imdb.com/title/tt0095327/","anime":true,"alias":"Grave of the Fireflies"},{"title":"Kimetsu no Yaiba","year":2019,"rating":8.5,"poster":"https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_.jpg","id":"tt9335498","type":"tv","url":"https://www.imdb.com/title/tt9335498/","anime":true,"alias":"Demon Slayer: Kimetsu no Yaiba"},{"title":"Naruto","year":2002,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_.jpg","id":"tt0409591","type":"tv","url":"https://www.imdb.com/title/tt0409591/","anime":true},{"title":"Kimi no na wa.","year":2016,"rating":8.4,"poster":"https://m.media-amazon.com/images/M/MV5BMjI1ODZkYTgtYTY3Yy00ZTJkLWFkOTgtZDUyYWM4MzQwNjk0XkEyXkFqcGc@._V1_.jpg","id":"tt5311514","type":"movie","url":"https://www.imdb.com/title/tt5311514/","anime":true,"alias":"Your Name"},{"title":"Chainsaw Man","year":2022,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZGY2ZTM2MWMtNzA2OS00ZjJlLWIwZTMtMDBhN2EwYjZjZjEyXkEyXkFqcGc@._V1_.jpg","id":"tt13616990","type":"tv","url":"https://www.imdb.com/title/tt13616990/","anime":true},{"title":"Cyberpunk: Edgerunners","year":2022,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BNjUwY2RlMjctYTA4My00NzNjLTlmYzQtMTg0NzM0ZDU5ZGY0XkEyXkFqcGc@._V1_.jpg","id":"tt12590266","type":"tv","url":"https://www.imdb.com/title/tt12590266/","anime":true},{"title":"Bleach","year":2004,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BOWQwOWY5NTUtMjAyZi00YjQzLTkwODgtNmQwZjU1MGIzZDhjXkEyXkFqcGc@._V1_.jpg","id":"tt0434665","type":"tv","url":"https://www.imdb.com/title/tt0434665/","anime":true},{"title":"Mononoke-hime","year":1997,"rating":8.3,"poster":"https://m.media-amazon.com/images/M/MV5BZTcyN2Y0MDYtMGI1NC00MWQ1LWFhZGMtN2U4NTcxZGYyNjljXkEyXkFqcGc@._V1_.jpg","id":"tt0119698","type":"movie","url":"https://www.imdb.com/title/tt0119698/","anime":true,"alias":"Princess Mononoke"},{"title":"Trigun","year":1998,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BNjVjZDE0MzEtN2Q1Mi00YjgyLWE0NTMtMWJiNDA5MGRmMmM2XkEyXkFqcGc@._V1_.jpg","id":"tt0251439","type":"tv","url":"https://www.imdb.com/title/tt0251439/","anime":true},{"title":"Fate/Zero","year":2011,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTEyMjRiYjUtMzJkOC00NDBmLWI4Y2YtNDk5ZTQyMDNhMjgxXkEyXkFqcGc@._V1_.jpg","id":"tt2051178","type":"tv","url":"https://www.imdb.com/title/tt2051178/","anime":true},{"title":"Hauru no ugoku shiro","year":2004,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BMTY1OTg0MjE3MV5BMl5BanBnXkFtZTcwNTUxMTkyMQ@@._V1_.jpg","id":"tt0347149","type":"movie","url":"https://www.imdb.com/title/tt0347149/","anime":true,"alias":"Howl's Moving Castle"},{"title":"Boku no Hîrô Akademia","year":2016,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BY2QzODA5OTQtYWJlNi00ZjIzLThhNTItMDMwODhlYzYzMjA2XkEyXkFqcGc@._V1_.jpg","id":"tt5626028","type":"tv","url":"https://www.imdb.com/title/tt5626028/","anime":true,"alias":"My Hero Academia"},{"title":"Koe no katachi","year":2016,"rating":8.2,"poster":"https://m.media-amazon.com/images/M/MV5BOTFiNzRiOWEtYTQwNy00NmRiLWE0ZWYtNTE0YjExZjFmZjkwXkEyXkFqcGc@._V1_.jpg","id":"tt5323662","type":"movie","url":"https://www.imdb.com/title/tt5323662/","anime":true,"alias":"A Silent Voice"},{"title":"Akira","year":1988,"rating":8.0,"poster":"https://m.media-amazon.com/images/M/MV5BNzlhZGRmZGEtM2ZjNC00MWRmLTk0MDctYzU1NzAzODIxYzEyXkEyXkFqcGc@._V1_.jpg","id":"tt0094625","type":"movie","url":"https://www.imdb.com/title/tt0094625/","anime":true},{"title":"Pâfekuto burû","year":1997,"rating":8.0,"poster":"https://m.media-amazon.com/images/M/MV5BYjkyZjY1OWItNjYyNC00ZjlhLTgwOTAtMGNiYTFmYTNmZDI3XkEyXkFqcGc@._V1_.jpg","id":"tt0156887","type":"movie","url":"https://www.imdb.com/title/tt0156887/","anime":true,"alias":"Perfect Blue"},{"title":"Tenkû no shiro Rapyuta","year":1986,"rating":8.0,"poster":"https://m.media-amazon.com/images/M/MV5BZjcyMjg2MzktNjg4YS00MjQzLTg0YWQtMjUyZDk2Y2Y0YzZjXkEyXkFqcGc@._V1_.jpg","id":"tt0092067","type":"movie","url":"https://www.imdb.com/title/tt0092067/","anime":true,"alias":"Castle in the Sky"},{"title":"Kôkaku kidôtai","year":1995,"rating":7.9,"poster":"https://m.media-amazon.com/images/M/MV5BNzljMjA3MTQtMjM1OS00OGJjLWJiYzctZDRiMTk1NWI5YzQ5XkEyXkFqcGc@._V1_.jpg","id":"tt0113568","type":"movie","url":"https://www.imdb.com/title/tt0113568/","anime":true,"alias":"Ghost in the Shell"},{"title":"Tokyo Ghoul","year":2014,"rating":7.7,"poster":"https://m.media-amazon.com/images/M/MV5BYmU0ODU1MzItYzA4Yi00NjI1LWIxNWQtYmRiMTkxNGQ2Mjk1XkEyXkFqcGc@._V1_.jpg","id":"tt3741634","type":"tv","url":"https://www.imdb.com/title/tt3741634/","anime":true},{"title":"Sailor Moon","year":1995,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BNDBhMGE3ZjAtM2VlYi00ZDVhLThiNDgtNTIxNzY5NjJmYWUyXkEyXkFqcGc@._V1_.jpg","id":"tt0114327","type":"tv","url":"https://www.imdb.com/title/tt0114327/","anime":true},{"title":"Gake no ue no Ponyo","year":2008,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BZDkzMzQ5ZmQtOTA3MC00MjhiLTk5M2UtNzk0MjEzZmVjN2UxXkEyXkFqcGc@._V1_.jpg","id":"tt0876563","type":"movie","url":"https://www.imdb.com/title/tt0876563/","anime":true,"alias":"Ponyo"},{"title":"Suzume no Tojimari","year":2022,"rating":7.6,"poster":"https://m.media-amazon.com/images/M/MV5BODhkNDhmNzktODFmMC00NDZiLWEzN2UtY2YwYzgzYTVlMWZmXkEyXkFqcGc@._V1_.jpg","id":"tt16428256","type":"movie","url":"https://www.imdb.com/title/tt16428256/","anime":true,"alias":"Suzume"},{"title":"Tenki no ko","year":2019,"rating":7.5,"poster":"https://m.media-amazon.com/images/M/MV5BMmJiYWI4ZjktMzgyZS00MjBiLThmOTYtZWJmOTUzOTFkMTFiXkEyXkFqcGc@._V1_.jpg","id":"tt9426210","type":"movie","url":"https://www.imdb.com/title/tt9426210/","anime":true,"alias":"Weathering with You"},{"title":"Kimi-tachi wa dô ikiru ka","year":2023,"rating":7.3,"poster":"https://m.media-amazon.com/images/M/MV5BMzA5Zjg3MTAtM2FhZS00NTNjLTg3NjEtNWQ4MTRhZjhiNzVmXkEyXkFqcGc@._V1_.jpg","id":"tt6587046","type":"movie","url":"https://www.imdb.com/title/tt6587046/","anime":true,"alias":"The Boy and the Heron"},{"title":"Re: ZERO -Starting Life in Another World- The Prophecy of the Throne","year":2021,"rating":6.3,"poster":"https://m.media-amazon.com/images/M/MV5BYWQ3ZmEwNDMtNTI1OC00NjI0LWI3YmUtYjAyZmIxMzNhYTY0XkEyXkFqcGc@._V1_.jpg","id":"tt18425008","type":"movie","url":"https://www.imdb.com/title/tt18425008/","anime":true,"alias":"Re:Zero Starting Life in Another World"}],"streams":[{"title":"Street Fighter","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/dJPT2Uf12X6aFg8i5N67NTpIZ9t.jpg","rating":"6.4","imdbId":"tt27419420","tmdbId":"1153576","provider":"royal_champion","ready":true},{"title":"Clayface","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg","rating":"7.4","imdbId":"tt34890576","tmdbId":"1400940","provider":"royal_champion","ready":true},{"title":"The Hunchback, Soul of Paris","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/3dHSDFEyUsjwRldplaRGygC5zkJ.jpg","rating":"6.6","imdbId":"tt37267166","tmdbId":"1480665","provider":"royal_champion","ready":true},{"title":"The Odyssey","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg","rating":"8.0","imdbId":"tt33764258","tmdbId":"1368337","provider":"royal_champion","ready":true},{"title":"The Hunger Games: Sunrise on the Reaping","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg","rating":"7.7","imdbId":"tt32558705","tmdbId":"1300968","provider":"royal_champion","ready":true},{"title":"Spider-Man: Brand New Day","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg","rating":"8.5","imdbId":"tt22084616","tmdbId":"969681","provider":"royal_champion","ready":true},{"title":"The Mosquito Bowl","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/wf5oOf7Em9bBoXniXiXvnGtZ6qs.jpg","rating":"7.6","imdbId":"tt36413910","tmdbId":"1458300","provider":"royal_champion","ready":true},{"title":"Way of the Warrior Kid","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/atI81xXKNVah7PJFBo3aXqQKtnG.jpg","rating":"7.6","imdbId":"tt32213169","tmdbId":"1280115","provider":"royal_champion","ready":true},{"title":"The Child","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/OnWBxkc0QVVhrFbIrfSQsZfuyr.jpg","rating":"7.5","imdbId":"tt36823912","tmdbId":"1506401","provider":"royal_champion","ready":true},{"title":"You Can See Everything","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/1CfIdJEAm3m1bgZ0jgjmZRxiCi5.jpg","rating":"8.5","imdbId":"tt45368240","tmdbId":"1765072","provider":"royal_champion","ready":true},{"title":"Resident Evil","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/gAgWJhUSQWCgtKR8170nMkYlBda.jpg","rating":"7.5","imdbId":"tt35538033","tmdbId":"1423191","provider":"royal_champion","ready":true},{"title":"Steps","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/jtfCcWZ3ZyKdgi0u7JVOxEOSSJP.jpg","rating":"7.1","imdbId":"tt14413964","tmdbId":"1595124","provider":"royal_champion","ready":true},{"title":"The Social Reckoning","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/vWbEuI3LuFOGYZIxESLAmwFwtvr.jpg","rating":"6.9","imdbId":"tt37510326","tmdbId":"1281331","provider":"royal_champion","ready":true},{"title":"Wicker","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/6FcBZOKvyrLCKGCyBG0ySCR4okt.jpg","rating":"7.5","imdbId":"tt29611136","tmdbId":"1195803","provider":"royal_champion","ready":true},{"title":"Drishyam: The Conclusion","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/6IEboqn0dKnUbu1AlWPuXLzgEtu.jpg","rating":"7.9","imdbId":"tt27050858","tmdbId":"1269325","provider":"royal_champion","ready":true},{"title":"Once Upon a Time in the Middle East","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/uS5RSCYHw9DJFZ0mMLJaPnuKNjA.jpg","rating":"8.9","imdbId":"tt34386754","tmdbId":"1391021","provider":"royal_champion","ready":true},{"title":"Heart of the Beast","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/6sYemVUn79UPKz1ZsSG6kPU4RVy.jpg","rating":"7.9","imdbId":"tt7526136","tmdbId":"1263337","provider":"royal_champion","ready":true},{"title":"Iron Man","type":"movie","year":"2008","poster":"https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg","rating":"7.7","imdbId":"tt0371746","tmdbId":"1726","provider":"royal_champion","ready":true},{"title":"Kalki 2898-AD","type":"movie","year":"2024","poster":"https://image.tmdb.org/t/p/w500/xRKmgcRUpjDubuWdHWpnXsdytY5.jpg","rating":"6.4","imdbId":"tt12735488","tmdbId":"801688","provider":"royal_champion","ready":true},{"title":"Hansel & Gretel's Halloween","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/taNnBPN5FrJqYxsiJIqAL0KhqZ.jpg","rating":"6.8","imdbId":"tt41927454","tmdbId":"1741617","provider":"royal_champion","ready":true},{"title":"Other Mommy","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/fGRNCssTRrhYZxNzykGGCoMsAVq.jpg","rating":"6.6","imdbId":"tt36586020","tmdbId":"1400837","provider":"royal_champion","ready":true},{"title":"Hope","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/6VY1ZKgpsc8CfGsQcCGiYEgHdH0.jpg","rating":"6.9","imdbId":"tt27369017","tmdbId":"1058424","provider":"royal_champion","ready":true},{"title":"Apocalypse Z: New World","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/wXln4DUrwcyjcFPwgQxFPYTlG1Z.jpg","rating":"6.2","imdbId":"tt37522541","tmdbId":"1507696","provider":"royal_champion","ready":true},{"title":"Beware Boiúna","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/tENVMxKvOkslv8kagVNdIEQ13RT.jpg","rating":"5.9","imdbId":"tt10377864","tmdbId":"1244523","provider":"royal_champion","ready":true},{"title":"Never Surrender","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/hKROmLddpzpjkxKKVFYFRAOXX1b.jpg","rating":"6.8","imdbId":"tt39370926","tmdbId":"1616687","provider":"royal_champion","ready":true},{"title":"Breeder","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/alsb3UC17kxIcytLWvwkmL0STgU.jpg","rating":"7.1","imdbId":"tt9213874","tmdbId":"1496696","provider":"royal_champion","ready":true},{"title":"Guarding Stars","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/5bsXFYXOlbzHBpl9mPaxmOPIQJ9.jpg","rating":"6.8","imdbId":"tt6611324","tmdbId":"1551025","provider":"royal_champion","ready":true},{"title":"New Girl","type":"tv","year":"2011","poster":"https://image.tmdb.org/t/p/w500/8oCqMlKKomCArVtyOjRzMN6g40Z.jpg","rating":"7.4","imdbId":"tt1826940","tmdbId":"1420","provider":"royal_champion","ready":true},{"title":"The Wire","type":"tv","year":"2002","poster":"https://image.tmdb.org/t/p/w500/4lbclFySvugI51fwsyxBTOm4DqK.jpg","rating":"8.6","imdbId":"tt0306414","tmdbId":"1438","provider":"royal_champion","ready":true},{"title":"The Gilded Age","type":"tv","year":"2022","poster":"https://image.tmdb.org/t/p/w500/tdsuFe0JVLqjxfptElRA9YFJcUE.jpg","rating":"7.7","imdbId":"tt4406178","tmdbId":"81723","provider":"royal_champion","ready":true},{"title":"Black Mirror","type":"tv","year":"2011","poster":"https://image.tmdb.org/t/p/w500/seN6rRfN0I6n8iDXjlSMk1QjNcq.jpg","rating":"8.3","imdbId":"tt2085059","tmdbId":"42009","provider":"royal_champion","ready":true},{"title":"Two and a Half Men","type":"tv","year":"2003","poster":"https://image.tmdb.org/t/p/w500/xgfjxyV3g1S68opzuvG6G87muDp.jpg","rating":"7.4","imdbId":"tt0369179","tmdbId":"2691","provider":"royal_champion","ready":true},{"title":"The Rookie","type":"tv","year":"2018","poster":"https://image.tmdb.org/t/p/w500/70kTz0OmjjZe7zHvIDrq2iKW7PJ.jpg","rating":"8.5","imdbId":"tt7587890","tmdbId":"79744","provider":"royal_champion","ready":true},{"title":"The Lord of the Rings: The Rings of Power","type":"tv","year":"2022","poster":"https://image.tmdb.org/t/p/w500/bMXWXKM9ydUmMTNvDnYo9QtCBRt.jpg","rating":"7.2","imdbId":"tt7631058","tmdbId":"84773","provider":"royal_champion","ready":true},{"title":"The Bear","type":"tv","year":"2022","poster":"https://image.tmdb.org/t/p/w500/eKfVzzEazSIjJMrw9ADa2x8ksLz.jpg","rating":"8.2","imdbId":"tt14452776","tmdbId":"136315","provider":"royal_champion","ready":true},{"title":"Eureka","type":"tv","year":"2006","poster":"https://image.tmdb.org/t/p/w500/f2l5hUk63hPqYTucnFy2HmElFV0.jpg","rating":"7.7","imdbId":"tt0796264","tmdbId":"4620","provider":"royal_champion","ready":true},{"title":"American Horror Story","type":"tv","year":"2011","poster":"https://image.tmdb.org/t/p/w500/yCkPLQ10qKIUgRBXmQVVMF1h96d.jpg","rating":"8.1","imdbId":"tt1844624","tmdbId":"1413","provider":"royal_champion","ready":true},{"title":"Doctor Who","type":"tv","year":"2005","poster":"https://image.tmdb.org/t/p/w500/lHfmc6d8pOVFrD0eOKPiDbjeucG.jpg","rating":"7.6","imdbId":"tt0436992","tmdbId":"57243","provider":"royal_champion","ready":true},{"title":"How I Met Your Mother","type":"tv","year":"2005","poster":"https://image.tmdb.org/t/p/w500/b34jPzmB0wZy7EjUZoleXOl2RRI.jpg","rating":"8.1","imdbId":"tt0460649","tmdbId":"1100","provider":"royal_champion","ready":true},{"title":"Modern Family","type":"tv","year":"2009","poster":"https://image.tmdb.org/t/p/w500/k5Qg5rgPoKdh3yTJJrLtyoyYGwC.jpg","rating":"7.9","imdbId":"tt1442437","tmdbId":"1421","provider":"royal_champion","ready":true},{"title":"The Mentalist","type":"tv","year":"2008","poster":"https://image.tmdb.org/t/p/w500/k0kMdO52LpC5JWgd0uWEH7gqcCe.jpg","rating":"8.4","imdbId":"tt1196946","tmdbId":"5920","provider":"royal_champion","ready":true},{"title":"It's Always Sunny in Philadelphia","type":"tv","year":"2005","poster":"https://image.tmdb.org/t/p/w500/o0tMMK33JqmtpcWw0H41cEr9xQB.jpg","rating":"8.2","imdbId":"tt0472954","tmdbId":"2710","provider":"royal_champion","ready":true},{"title":"The Vampire Diaries","type":"tv","year":"2009","poster":"https://image.tmdb.org/t/p/w500/aBkVgChtyyJaHyZh1gfd8DbzQon.jpg","rating":"8.3","imdbId":"tt1405406","tmdbId":"18165","provider":"royal_champion","ready":true},{"title":"Community","type":"tv","year":"2009","poster":"https://image.tmdb.org/t/p/w500/3KUjDt8XY7w2Ku70UE0SECmv1zP.jpg","rating":"8.0","imdbId":"tt1439629","tmdbId":"18347","provider":"royal_champion","ready":true},{"title":"The Voice","type":"tv","year":"2011","poster":"https://image.tmdb.org/t/p/w500/7ah1WExcMkzbq7sARCTmcC23tBr.jpg","rating":"5.9","imdbId":"tt1839337","tmdbId":"37678","provider":"royal_champion","ready":true},{"title":"The Flash","type":"tv","year":"2014","poster":"https://image.tmdb.org/t/p/w500/yZevl2vHQgmosfwUdVNzviIfaWS.jpg","rating":"7.7","imdbId":"tt3107288","tmdbId":"60735","provider":"royal_champion","ready":true},{"title":"Seinfeld","type":"tv","year":"1989","poster":"https://image.tmdb.org/t/p/w500/aCw8ONfyz3AhngVQa1E2Ss4KSUQ.jpg","rating":"8.2","imdbId":"tt0098904","tmdbId":"1400","provider":"royal_champion","ready":true},{"title":"A Story of Derry","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/4PtzGcegF5Po1NmDAW9IklyvAUh.jpg","rating":"6.7","imdbId":"tt50389959","tmdbId":"1813355","provider":"royal_champion","ready":true},{"title":"Ghost Soldier","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/8Y4oJ5iUs3hgPcDB3SIEmsNYjZk.jpg","rating":"8.7","imdbId":"tt38686316","tmdbId":"1562642","provider":"royal_champion","ready":true},{"title":"Ramayana: Rise of a Legend","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/vBQ7wks68OhJKlb3RnXSl2yXBXK.jpg","rating":"7.4","imdbId":"tt27988879","tmdbId":"656908","provider":"royal_champion","ready":true},{"title":"The Hunger Games: Mockingjay - Part 1","type":"movie","year":"2014","poster":"https://image.tmdb.org/t/p/w500/4FAA18ZIja70d1Tu5hr5cj2q1sB.jpg","rating":"6.8","imdbId":"tt1951265","tmdbId":"131631","provider":"royal_champion","ready":true},{"title":"The Hunger Games: Catching Fire","type":"movie","year":"2013","poster":"https://image.tmdb.org/t/p/w500/vrQHDXjVmbYzadOXQ0UaObunoy2.jpg","rating":"7.4","imdbId":"tt1951264","tmdbId":"101299","provider":"royal_champion","ready":true},{"title":"The Hunger Games","type":"movie","year":"2012","poster":"https://image.tmdb.org/t/p/w500/apa5G43Hha7kH7wJG0gkkHT7FA9.jpg","rating":"7.2","imdbId":"tt1392170","tmdbId":"70160","provider":"royal_champion","ready":true},{"title":"The Mongoose","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/eSS5mvSG84UUuvtbHel5Yu3Wik4.jpg","rating":"6.6","imdbId":"tt13611778","tmdbId":"1294189","provider":"royal_champion","ready":true},{"title":"The Fix","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/jlP8XDjZN89GrpM3je5Uf8Grqx8.jpg","rating":"5.8","imdbId":"tt9601292","tmdbId":"1228834","provider":"royal_champion","ready":true},{"title":"The Hunger Games: The Ballad of Songbirds & Snakes","type":"movie","year":"2023","poster":"https://image.tmdb.org/t/p/w500/mBaXZ95R2OxueZhvQbcEWy2DqyO.jpg","rating":"6.9","imdbId":"tt10545296","tmdbId":"695721","provider":"royal_champion","ready":true},{"title":"Best Pancakes in the County","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/wXVYDQl2ENk3NhT1ETS4C8cAEOC.jpg","rating":"6.0","imdbId":"tt38258118","tmdbId":"1615596","provider":"royal_champion","ready":true},{"title":"The Beast","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/ocg5JfJP19fodcv5uQUApkmZMdI.jpg","rating":"5.2","imdbId":"tt29256561","tmdbId":"1185344","provider":"royal_champion","ready":true},{"title":"Godzilla Minus Zero","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/hSmIJluOJmTWvJs4d7kHRxjc8s8.jpg","rating":"7.6","imdbId":"tt34384661","tmdbId":"1381071","provider":"royal_champion","ready":true},{"title":"War of the Worlds","type":"movie","year":"2025","poster":"https://image.tmdb.org/t/p/w500/yvirUYrva23IudARHn3mMGVxWqM.jpg","rating":"4.0","imdbId":"tt13186306","tmdbId":"755898","provider":"royal_champion","ready":true},{"title":"Project Hail Mary","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/iOb2fjXLbpJgyQXe46n1WtGCnaa.jpg","rating":"8.6","imdbId":"tt12042730","tmdbId":"687163","provider":"royal_champion","ready":true},{"title":"Colony","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/enz3WLx5QU1FUyhXZld04QWIc6N.jpg","rating":"8.2","imdbId":"tt34385135","tmdbId":"1375646","provider":"royal_champion","ready":true},{"title":"Interstellar","type":"movie","year":"2014","poster":"https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg","rating":"8.5","imdbId":"tt0816692","tmdbId":"157336","provider":"royal_champion","ready":true},{"title":"Avengers: Endgame","type":"movie","year":"2019","poster":"https://image.tmdb.org/t/p/w500/jtDv3lCnST0fZRvdYFwR5CVwK2x.jpg","rating":"8.2","imdbId":"tt4154796","tmdbId":"299534","provider":"royal_champion","ready":true},{"title":"The End of Oak Street","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/7DmtuAK5gYGlMFA45Oxkl1bEpIC.jpg","rating":"7.0","imdbId":"tt27165187","tmdbId":"1101383","provider":"royal_champion","ready":true},{"title":"Dune: Part Two","type":"movie","year":"2024","poster":"https://image.tmdb.org/t/p/w500/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg","rating":"8.1","imdbId":"tt15239678","tmdbId":"693134","provider":"royal_champion","ready":true},{"title":"Obsession","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg","rating":"8.2","imdbId":"tt37287335","tmdbId":"1339713","provider":"royal_champion","ready":true},{"title":"Fall 2: Deadpoint","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/fgSm5ylwiXbIHn8UbUXDjk9RRu4.jpg","rating":"7.2","imdbId":"tt31192372","tmdbId":"1101412","provider":"royal_champion","ready":true},{"title":"Mutiny","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/pu2VxGlpGwffOx292w18b1tv96j.jpg","rating":"7.6","imdbId":"tt32338669","tmdbId":"1288445","provider":"royal_champion","ready":true},{"title":"Perfect Liars","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/kej8EipJOvfHUHFg5wtT7gQ6bNb.jpg","rating":"7.1","imdbId":"tt18351090","tmdbId":"1568060","provider":"royal_champion","ready":true},{"title":"The Vanished","type":"movie","year":"2018","poster":"https://image.tmdb.org/t/p/w500/lTo5AEHuZwTjrn9Sk5quioEP7FS.jpg","rating":"7.4","imdbId":"tt6955298","tmdbId":"509467","provider":"royal_champion","ready":true},{"title":"Home Alone","type":"movie","year":"1990","poster":"https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg","rating":"7.5","imdbId":"tt0099785","tmdbId":"771","provider":"royal_champion","ready":true},{"title":"Buddy","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/1BdZbNvl1SfrrX8J9X5tQzN6Ivu.jpg","rating":"6.7","imdbId":"tt37281055","tmdbId":"1514026","provider":"royal_champion","ready":true},{"title":"Clashing Through the Snow","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/95K1Y96ELBDL3M8kyTVb5wocCtX.jpg","rating":"6.1","imdbId":"tt39316936","tmdbId":"1611767","provider":"royal_champion","ready":true},{"title":"Toy Story 5","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/sfQtVlIHljToOwYjhe21KPGzZWK.jpg","rating":"8.2","imdbId":"tt29355505","tmdbId":"1084244","provider":"royal_champion","ready":true},{"title":"Ebenezer","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/6H2N59jJW1hZEzn2ZdrMvJw5vNI.jpg","rating":"7.5","imdbId":"tt38773219","tmdbId":"1567605","provider":"royal_champion","ready":true},{"title":"Coyote vs. Acme","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/kYDCl2y0VPvhT5eYWbMRInPoB03.jpg","rating":"8.2","imdbId":"tt1756855","tmdbId":"1204680","provider":"royal_champion","ready":true},{"title":"Minions & Monsters","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/4LwvU9SZc8QQzW1X1FAPhNbXnEU.jpg","rating":"7.5","imdbId":"tt32890033","tmdbId":"1315772","provider":"royal_champion","ready":true},{"title":"Deadpool & Wolverine","type":"movie","year":"2024","poster":"https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg","rating":"7.6","imdbId":"tt6263850","tmdbId":"533535","provider":"royal_champion","ready":true},{"title":"Parasite","type":"movie","year":"2019","poster":"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg","rating":"8.5","imdbId":"tt6751668","tmdbId":"496243","provider":"royal_champion","ready":true},{"title":"Moana","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/gaet1xQ2nxrG0V1Ep9T20ZMNEIC.jpg","rating":"7.4","imdbId":"tt27419466","tmdbId":"1108427","provider":"royal_champion","ready":true},{"title":"A Dog's Perfect Christmas","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/zvsNAohDHRWcGvbPSD7r3WojpKb.jpg","rating":"7.0","imdbId":"tt38515310","tmdbId":"1570488","provider":"royal_champion","ready":true},{"title":"Home Alone 2: Lost in New York","type":"movie","year":"1992","poster":"https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg","rating":"6.8","imdbId":"tt0104431","tmdbId":"772","provider":"royal_champion","ready":true},{"title":"Matchbox the Movie","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/aHhHRz6nOpwkqJs5ASeRGAdK2dt.jpg","rating":"7.5","imdbId":"tt28498219","tmdbId":"1148365","provider":"royal_champion","ready":true},{"title":"Madden","type":"movie","year":"2026","poster":"https://image.tmdb.org/t/p/w500/bRa83oPFFPqaAF3wrpVWPqqfFel.jpg","rating":"6.5","imdbId":"tt24818230","tmdbId":"1131943","provider":"royal_champion","ready":true},{"title":"How the Grinch Stole Christmas","type":"movie","year":"2000","poster":"https://image.tmdb.org/t/p/w500/8Cb5eOuidzi2l3oBA093WazikHR.jpg","rating":"6.8","imdbId":"tt0170016","tmdbId":"8871","provider":"royal_champion","ready":true}],"sports":[{"title":"NFL Network","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5ed7ea60fe8e3842203b0741187f0fd7-thumbnail.jpg","rating":0,"provider":"HD | NFL Network (ESPN)","ready":true},{"title":"Carolina Panthers at Tampa Bay Buccaneers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/609df08b6db360db6a2a551e71c04c7d-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Kansas City Chiefs at Los Angeles Rams","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/9c4cf38d331b44c581e48169adcde3b3-thumbnail.jpg","rating":0,"provider":"HD | Prime Video","ready":true},{"title":"Texas Tech Red Raiders at Utah Utes","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/3b29be5ad4ce4eb29e546f13a3b6347b-thumbnail.jpg","rating":0,"provider":"HD | ABC","ready":true},{"title":"Wake Forest Demon Deacons at Miami Hurricanes","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/55b7ff1057d44307954bc79485f80571-thumbnail.jpg","rating":0,"provider":"HD | ABC","ready":true},{"title":"Texas Longhorns at Georgia Bulldogs","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/fc82038823b04771c7bdd73ea1b159f9-thumbnail.jpg","rating":0,"provider":"HD | ABC","ready":true},{"title":"Indiana Hoosiers at UCLA Bruins","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2f7425ea96266e3bacbe8ddeadc9a09e-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"Detroit Lions at Atlanta Falcons","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/039acca570e48a5268135cf06226cd6b-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Jacksonville Jaguars at Chicago Bears","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e0f72503e8b7e7f5d9b969a200664a23-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"Cincinnati Bengals at Cleveland Browns","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/47d146eabc4beeac6678a2c261c2f6b7-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Washington Commanders at Tennessee Titans","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/9c57e358fa5e48e31307cb3d43de1b2a-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Green Bay Packers at New Orleans Saints","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/6a40966e60dad3a609f89fb6b444455d-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"San Francisco 49ers at New York Giants","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/a27e0556ca9a127f10bfc5b4bb2609c5-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"Los Angeles Chargers at Tampa Bay Buccaneers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2ae42616d5905d59fa994ba0f17b138c-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Miami Dolphins at Denver Broncos","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b2b9b181865bc00e4f7f68452826c6f6-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"Philadelphia Eagles at Arizona Cardinals","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/111cc6cfb650bab2c485a837fed9a22e-thumbnail.jpg","rating":0,"provider":"HD | Fox","ready":true},{"title":"Carolina Panthers at Minnesota Vikings","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/0ee969bb5c93e64f8f20ff2a1b75c0b4-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Buffalo Bills at New England Patriots","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/969d72fe77e303e6481d185c40f0c886-thumbnail.jpg","rating":0,"provider":"HD | CBS","ready":true},{"title":"Houston Texans at Pittsburgh Steelers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/798f649f7957236ff0571eacb66bca48-thumbnail.jpg","rating":0,"provider":"HD | NBC","ready":true},{"title":"Dallas Cowboys at Seattle Seahawks","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2e07f2ca7e8a41ac55f45afcb215f596-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Fox Footy","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/514cf8272ec290889a5ce6fd299fb9c8-thumbnail.jpg","rating":0,"provider":"HD | Kayo","ready":true},{"title":"Rider Broncs at UConn Huskies","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/295941b8e75797d3a6ebf5364c778768-thumbnail.jpg","rating":0,"provider":"HD | FS1","ready":true},{"title":"Washington Wizards vs. Charlotte Hornets","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/fec285d386436a7e639e3f63842e4b27-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Denver Nuggets vs. Detroit Pistons","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/17b1a9baddba721a33aa3551c71ce537-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Oklahoma City Thunder vs. Brooklyn Nets","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e18c581f30c20dc7df6d0cb5dd75674d-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Los Angeles Lakers vs. Houston Rockets","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/564f3db2e3bc0cfd40a845968843639f-thumbnail.jpg","rating":0,"provider":"HD | NBCSN","ready":true},{"title":"Boston Celtics vs. Dallas Mavericks","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/eea4069ae916603662051d5e72d248b7-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"San Antonio Spurs vs. Milwaukee Bucks","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/bd7cb54fc408c4debcb249f4fce8b40f-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"New Orleans Pelicans vs. Sacramento Kings","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/7012e5183ce01eab9f36175b94907574-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Columbia Lions at St. John's Red Storm","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/9326518e2c6b043da47d69d977e0148b-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Indiana Pacers vs. Cleveland Cavaliers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2fa44c939705107d594694add94d4e17-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Memphis Grizzlies vs. Philadelphia 76ers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/c95a7c1c0764cade7a1cd39762679d59-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Florida State Seminoles at Tennessee Volunteers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/bf6532e8cfbe56d7ec808023612eb6d6-thumbnail.jpg","rating":0,"provider":"HD | ESPN2","ready":true},{"title":"Atlanta Hawks vs. Miami Heat","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/699ef457173bd534733a1d8582e4cdcf-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"New York Knicks vs. Chicago Bulls","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f229ea09ea10c7dc17403f8bc6eaacee-thumbnail.jpg","rating":0,"provider":"HD | NBC","ready":true},{"title":"Northern Iowa Panthers at Kansas Jayhawks","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b777d7c4c8b99781179cb6edd7f602ed-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Rutgers Scarlet Knights at Indiana Hoosiers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/481ffeda4c4d95151761926c92f7f606-thumbnail.jpg","rating":0,"provider":"HD | FS1","ready":true},{"title":"Toronto Raptors vs. Houston Rockets","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f50870fb55a1aaed6c5a513aa6b42683-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"LA Clippers vs. Phoenix Suns","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/a6f8e8d82351ac43d8465b4658bd9029-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Texas Longhorns at Louisville Cardinals","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/c2a1d4138807f1fdb3fa5b666a70438a-thumbnail.jpg","rating":0,"provider":"HD | ESPN2","ready":true},{"title":"LSU New Orleans Privateers at Arizona Wildcats","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f7f26827fbc23c528b086854cf480a93-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Wake Forest Demon Deacons at LSU Tigers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/aee00293e11f92d7b433e4a7da40c3ff-thumbnail.jpg","rating":0,"provider":"HD | SEC Network","ready":true},{"title":"Duke Blue Devils at Florida Gators","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/585c5580097f7c9eaf93c5165f95339a-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Utah Jazz vs. Golden State Warriors","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/a98e4b8039185eee90dc9b9ad4e9a5ac-thumbnail.jpg","rating":0,"provider":"HD | Home","ready":true},{"title":"Oregon Ducks at UCLA Bruins","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d586ca9366f9348698612f1d75fa2f53-thumbnail.jpg","rating":0,"provider":"HD | FS1","ready":true},{"title":"Minnesota Timberwolves vs. Portland Trail Blazers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/7880a80e56e10fbedecf078c7891217a-thumbnail.jpg","rating":0,"provider":"HD | NBC","ready":true},{"title":"Willow","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2e3cba2a94ae6af4b958675e73fe91e9-thumbnail.jpg","rating":0,"provider":"HD | Willow","ready":true},{"title":"Fox Cricket","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5dfe2fc8e56d59add47afb0f6e996e55-thumbnail.jpg","rating":0,"provider":"HD | Kayo","ready":true},{"title":"Lecce vs. Atalanta","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d82e4fbb8144264f2e594561c160ab5a-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Cagliari vs. AC Milan","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/735b4ac3c0ad525e27ad794bdbf4a090-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Espanyol vs. Getafe","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/a22f135898bdb59ff43fd1966f745ba1-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Coventry City vs. Ipswich Town","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/0aeacbf2c72e7bdbef40699d2baffac1-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Real Sociedad vs. Real Madrid","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1a290c2123db8e54f18bfd0579fee777-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Chelsea vs. Crystal Palace","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5711b5072387209ac8f9897aa982c1e8-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Hull City vs. Nottingham Forest","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/53f79c769e6935f893ec572ec72df1a8-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Liverpool vs. Sunderland","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b8b8019daf56975b24830d01aaaa69d8-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Manchester City vs. Leeds United","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/3fb0d36d657b0a5e979c6bf6112dfebc-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"AFC Bournemouth vs. Brighton & Hove Albion","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2142c3b580bb09936d8e33e9dac6bb71-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Aston Villa vs. Everton","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/c6b79026c0477d6fd1e77cc87bc6d2dd-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Brentford vs. Arsenal","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/84607faafa1dee1783eda98160360aab-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Newcastle United vs. Manchester United","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/3591770fe188d6b2fffd032cda97ab48-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Barcelona vs. Atlético Madrid","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/eb66c50fa7390e7accdafe75a72f24ba-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"New England Revolution vs. Philadelphia Union","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/92b4fce7b6c33b137c08c2f2b9699255-thumbnail.jpg","rating":0,"provider":"HD | Apple TV","ready":true},{"title":"FC Dallas vs. Portland Timbers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5793d1aefa9075b1fafae3a5b31bdb24-thumbnail.jpg","rating":0,"provider":"HD | Apple TV","ready":true},{"title":"St. Louis CITY SC vs. LAFC","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/dd3e757b37471d7e0a4738249ea695c8-thumbnail.jpg","rating":0,"provider":"HD | Apple TV","ready":true},{"title":"San Jose Earthquakes vs. Houston Dynamo FC","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1c99693508949832fc71a5df384583ec-thumbnail.jpg","rating":0,"provider":"HD | Apple TV","ready":true},{"title":"Tottenham Hotspur vs. Fulham","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/9253c50455f9223a9ec0c8334c82e3b7-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Telstar vs. FC Groningen","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e200ce2632a70f28e02ca98d468c4062-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Bayern Munich vs. SC Paderborn 07","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2053ea9d677bb58d8cc6b417962ba103-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"Bologna vs. AS Roma","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/bedf7631f51f3562da6653e22d54fed3-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Toulouse vs. Paris Saint-Germain","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/3aa480b33d8995092bb6142833b67a16-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Alavés vs. Espanyol","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e812cf2fbdd1cdde74250678001dc7a7-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Chelsea vs. Liverpool","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/84c9da9953e0f36486ca09573b558b21-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Racing Santander vs. Deportivo","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f8e5690ee34e02ee9edfb59b95eb4efe-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Monza vs. Como","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5cb2778a2c043909292dbcb738dbc36f-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"1. FC Union Berlin vs. Hamburg SV","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d0b33ec7042cb518e5fa49b575776c36-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"Bayer Leverkusen vs. Borussia Mönchengladbach","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/da11f767c1c01acbfcd623000077349a-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"FC Augsburg vs. FC Cologne","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/7738f914e3fdb273fe5868adb2491323-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"RB Leipzig vs. Mainz","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/eaf70ec74cb0b487f6989539269de9ff-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"SC Freiburg vs. TSG Hoffenheim","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/4f4b5d2ba7a5305d3a0fbc2051b30cd0-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"AFC Bournemouth vs. Hull City","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/bfb4200b89e061a9b981e3d735400c05-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Aston Villa vs. Crystal Palace","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/979215d240c8a3bf8ab18e9e3a162c9c-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Leeds United vs. Ipswich Town","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e4495cefe2cf53084972cee05e682376-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Manchester United vs. Coventry City","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/07ce678de48b34ab5dacee04e37d9e2e-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Rayo Vallecano vs. Levante","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/ec007181a6b116ae57ec68869aeea0d2-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Willem II vs. Feyenoord Rotterdam","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/326102f58a867f8c0f603d2c4eeddd2b-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Lille vs. AJ Auxerre","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1b63b57d13168f75ddbb71e1ec63b064-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Frosinone vs. Inter Milan","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/fb7fac195a0f8929331f8bdaea670237-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Villarreal vs. Real Sociedad","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/05beb6af531c6a76c1cdd58458ad66f1-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Eintracht Frankfurt vs. Werder Bremen","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/67152e23b56f43b1f416ab4ef492d3ca-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"Nottingham Forest vs. Brighton & Hove Albion","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/faf2cc2691170ec6587d74cb57c3e75c-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Sparta Rotterdam vs. NEC Nijmegen","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/8a3c8b1b8d50d644530be64e92db8ed8-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"AZ Alkmaar vs. PSV Eindhoven","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/565c1d73da57f74744fdb3ccc5964567-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Napoli vs. Lecce","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/730ad9b586d9449ef2858c88247762c0-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"AS Monaco vs. Angers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/ab59d36c1e8568c59cb7eee0ec775271-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Lens vs. Le Havre AC","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1d526b873a45c7f940ddc0fc9bf687c4-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Paris FC vs. Le Mans","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/7816cce0610c8f2b733399183d07e16c-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Strasbourg vs. Lorient","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/491afdf963c3042edfa8b00a09060da3-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Barcelona vs. Celta Vigo","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/baab0ccac534acf1c57f3f86328a796b-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Brentford vs. Manchester City","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/23489b01a62172fa035abc096808c8ed-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Fortuna Sittard vs. PEC Zwolle","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b1db4901e269be6d2cb3c9f067b5937a-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Heerenveen vs. SC Cambuur","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/4eea98ffffd1ebca0006cc3282f3b0ea-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Genoa vs. Torino","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5f86cb256d6c03567a9946bb9f5a7cc5-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Osasuna vs. Elche","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/62d143162cb32f64ef3a7a32d3e4c448-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Ajax Amsterdam vs. FC Utrecht","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/c794558347821583934588431288be2e-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Go Ahead Eagles vs. FC Twente","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/038fa5fedfe335c22776379075a8617b-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Everton vs. Fulham","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/67286dc502b5b295229d77bae58166c7-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Newcastle United vs. Sunderland","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e4c48d036032e5e3a0d32f1e8a59e7f4-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Lazio vs. Atalanta","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/c9f86946f6d7ca5411f95a912de91567-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Troyes vs. Lyon","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/e89d9253b6d06e5482836400981022b2-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Schalke 04 vs. Borussia Dortmund","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/6ca8941af601eb90529367d8f6cbdaa4-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"Athletic Club vs. Real Madrid","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/43831e45d98f3b66c849afaa9cd7012b-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"ADO Den Haag vs. Excelsior","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/250ad548b452e1a4d0ccc7b382f9c81c-thumbnail.jpg","rating":0,"provider":"HD | ESPN","ready":true},{"title":"Stade Rennais vs. Brest","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/ef2834dc94e1befd6796a5f0b8a3d091-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"SV Elversberg vs. VfB Stuttgart","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1cd6e2a53faa927b67b75c3761fd65af-thumbnail.jpg","rating":0,"provider":"HD | Bundesliga","ready":true},{"title":"Tottenham Hotspur vs. Arsenal","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d3a1dbf18001545c2133d62ed3029266-thumbnail.jpg","rating":0,"provider":"HD | Premier League","ready":true},{"title":"Juventus vs. Udinese","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f9054bf685c130edfc2e52da6cae980b-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Getafe vs. Valencia","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/8e9c3bb9a1c5a83e941600fb761aa354-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"AC Milan vs. Parma","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/01b40f30c8197afa0f210f57aaa27012-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Marseille vs. Nice","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/1b75af9a792a6fa6a2895ce88014f1e4-thumbnail.jpg","rating":0,"provider":"HD | Ligue 1+","ready":true},{"title":"Atlético Madrid vs. Real Betis","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/176b2bd2bb4d721911a734ac71d53e07-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Venezia vs. Sassuolo","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/44fe214676e46a65cede595424be2c3d-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Fiorentina vs. Cagliari","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5634eb7152dd24c941b46b56e64dd163-thumbnail.jpg","rating":0,"provider":"HD | Paramount+","ready":true},{"title":"Sevilla vs. Málaga","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/19151fa4bd44effda1cd8c21b7bf97db-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"NHL Network","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/4a70bb8cf331b8ab0299fd836b56e2ed-thumbnail.jpg","rating":0,"provider":"HD | NHL Network","ready":true},{"title":"Ottawa Senators vs. Nashville Predators","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/0c5ee16141d4191481c0be4d09f9f011-thumbnail.jpg","rating":0,"provider":"HD | Scripps Sports","ready":true},{"title":"Carolina Hurricanes vs. New York Rangers","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/40e2ec2a8323dc09937350322ae0a0f7-thumbnail.jpg","rating":0,"provider":"HD | MSG","ready":true},{"title":"Columbus Blue Jackets vs. Pittsburgh Penguins","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/651f94c3870052c609f5f4151f87c1ee-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Philadelphia Flyers vs. Toronto Maple Leafs","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d14d959aa88867773d456b34716b7528-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Chicago Blackhawks vs. Winnipeg Jets","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/2ebe21556a991ec93938080000f4fa69-thumbnail.jpg","rating":0,"provider":"HD | ESPN+","ready":true},{"title":"Montreal Canadiens vs. Utah Mammoth","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/8e1636c51c19a10a3a39d0b9a775bee1-thumbnail.jpg","rating":0,"provider":"HD | Utah 16","ready":true},{"title":"Kill Tony LIVE New Year's Eve 2026","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b34215465588fabefc5ed64051b4f8fc-thumbnail.jpg","rating":0,"provider":"HD | PPV","ready":true},{"title":"Fox League","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/5ec4933f4ae6363e151dfe5c75ad24e3-thumbnail.jpg","rating":0,"provider":"HD | Kayo","ready":true},{"title":"Tennis Channel","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/cdab425a6142f35617238cfe7a753d18-thumbnail.jpg","rating":0,"provider":"HD | Tennis Channel","ready":true},{"title":"WWE NXT","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/ef5595e08561ede45c52b36a0b62af76-thumbnail.jpg","rating":0,"provider":"HD | CW on ESPN","ready":true},{"title":"AEW Wednesday Night Dynamite","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/b406ff9100d91b9210600260350246ff-thumbnail.jpg","rating":0,"provider":"HD | TBS","ready":true},{"title":"TNA Impact","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/78f581ee61589a76f6bcdeb095f95c12-thumbnail.jpg","rating":0,"provider":"HD | AMC","ready":true},{"title":"WWE Friday Night Smackdown","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/ec7810b68fc39115ce3510bcf9687a63-thumbnail.jpg","rating":0,"provider":"HD | USA","ready":true},{"title":"AEW Saturday Night Collision","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/6e29b1bb679dd5133c85bbaadc2c4b13-thumbnail.jpg","rating":0,"provider":"HD | TNT","ready":true},{"title":"24/7 South Park","type":"movie","year":"","poster":"https://thumbs.poocloud.in/southpark/preview.jpg","rating":0,"provider":"HD | 24/7 channel","ready":true},{"title":"24/7 COWS","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/213d77252211e1926309f43b38263a4f-thumbnail.jpg","rating":0,"provider":"HD | 24/7 channel","ready":true},{"title":"24/7 Family Guy","type":"movie","year":"","poster":"https://thumbs.poocloud.in/familyguy/preview.jpg","rating":0,"provider":"HD | 24/7 channel","ready":true},{"title":"24/7 The Simpsons","type":"movie","year":"","poster":"https://thumbs.poocloud.in/thesimpsons/preview.jpg","rating":0,"provider":"HD | 24/7 channel","ready":true},{"title":"24/7 SpongeBob Squarepants","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/f8e24d78314ed44b137c90cbf50b1c1d-thumbnail.jpg","rating":0,"provider":"HD | 24/7 channel","ready":true},{"title":"Rally TV","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/0b5137de6f5809a3c652fad1b9c1bd57-thumbnail.jpg","rating":0,"provider":"24/7 channel","ready":true},{"title":"CNN","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d7f778fdf3a78f715d03d17e67451530-thumbnail.jpg","rating":0,"provider":"HD | CNN","ready":true},{"title":"Fox News","type":"movie","year":"","poster":"https://static.ppvservices.st/assets/thumb/d2a0d8cc64b2affb7efc5b466a31f524-thumbnail.jpg","rating":0,"provider":"HD | Fox News","ready":true}],"genres":{"12 angry men":["Crime","Drama"],"12th fail":["Biography","Drama"],"1917":["Drama","War"],"2001: a space odyssey":["Adventure","Sci-Fi"],"3 idiots":["Comedy","Drama"],"a beautiful mind":["Biography","Drama","Mystery"],"a clockwork orange":["Crime","Sci-Fi"],"a dog's perfect christmas":["Comedy","Drama","Family"],"a separation":["Drama"],"a story of derry":["Fantasy","Horror"],"a talent for murder":["Biography","Crime","Drama","Thriller"],"alien":["Horror","Sci-Fi"],"aliens":["Action","Adventure","Horror","Sci-Fi","Thriller"],"all about eve":["Drama"],"allen":["Adventure","Comedy","Drama","Family","Sci-Fi"],"amadeus":["Biography","Drama","Music"],"american beauty":["Drama"],"american history x":["Crime","Drama"],"amélie":["Comedy","Romance"],"animals":["Action","Crime","Drama","Thriller"],"apocalypse now":["Drama","Mystery","War"],"apocalypse z: new world":["Drama","Horror","Thriller"],"artificial":["Biography","Comedy","Drama","Thriller"],"attack on titan: the last attack":["Animation","Action","Adventure","Drama","Fantasy","Horror"],"avengers: doomsday":["Action","Adventure","Sci-Fi","Thriller"],"avengers: endgame":["Action","Adventure","Sci-Fi"],"avengers: infinity war":["Action","Adventure","Sci-Fi"],"back to the future":["Adventure","Comedy","Sci-Fi"],"backrooms":["Horror","Sci-Fi","Thriller"],"batman begins":["Crime"],"being heumann":["Biography","Drama","History"],"best pancakes in the county":["Action","Crime","Thriller"],"beware boiúna":["Action","Horror","Thriller"],"bicycle thieves":["Drama"],"braveheart":["Drama","War"],"breeder":["Horror","Thriller"],"buddy":["Comedy","Fantasy","Horror","Thriller"],"capernaum":["Drama"],"casablanca":["Drama","Romance","War"],"casino":["Action","Adventure","Thriller"],"casino royale":["Action","Adventure","Thriller"],"catch me if you can":["Biography","Crime","Drama"],"chinatown":["Drama","Mystery","Thriller"],"cinema paradiso":["Drama","Romance"],"citizen kane":["Drama","Mystery"],"city lights":["Comedy","Drama","Romance"],"city of god":["Crime","Drama"],"clashing through the snow":["Comedy","Romance"],"clayface":["Horror","Sci-Fi","Thriller"],"club kid":["Comedy","Drama"],"coco":["Animation","Adventure","Drama","Family","Fantasy","Music","Mystery"],"colony":["Action","Adventure","Crime","Fantasy","Horror","Mystery","Sci-Fi","Thriller"],"come and see":["Drama","Thriller","War"],"coyote vs. acme":["Animation","Adventure","Comedy","Family","Fantasy"],"dangal":["Action","Biography","Drama","Sport"],"das boot":["Drama","War"],"dead poets society":["Comedy","Drama"],"deadpool & wolverine":["Action","Adventure","Comedy","Sci-Fi"],"demon slayer: kimetsu no yaiba infinity castle":["Animation","Action","Adventure","Fantasy","Horror","Thriller"],"dial m for murder":["Crime","Drama","Mystery","Thriller"],"die hard":["Action","Thriller"],"disclosure day":["Action","Mystery","Sci-Fi","Thriller"],"django unchained":["Drama","Western"],"double indemnity":["Crime","Drama","Film-Noir","Mystery","Thriller"],"downfall":["Biography","Drama","History","War"],"dr. strangelove or: how i learned to stop worrying and love the bomb":["Comedy","War"],"drishyam: the conclusion":["Crime","Drama","Mystery","Thriller"],"drummer boy":["Family","Musical","Romance","War"],"dune":["Action","Adventure","Drama","Sci-Fi"],"dune: part two":["Action","Adventure","Drama","Sci-Fi"],"ebenezer":["Adventure","Comedy","Drama","Fantasy","Thriller"],"eternal sunshine of the spotless mind":["Drama","Romance","Sci-Fi"],"fall 2: deadpoint":["Adventure","Drama","Thriller"],"fight club":["Crime","Drama","Thriller"],"finding nemo":["Animation","Adventure","Comedy","Family"],"focker in-law":["Comedy","Drama"],"for a few dollars more":["Short","Crime","Romance"],"forrest gump":["Drama","Romance"],"full metal jacket":["Drama","War"],"gentle monster":["Drama","Thriller"],"ghost soldier":["Action","Thriller"],"gladiator":["Action","Adventure","Drama"],"godzilla minus zero":["Action","Drama","Horror","Sci-Fi","Thriller"],"gone with the wind":["Drama","Romance","War"],"good will hunting":["Drama","Romance"],"goodfellas":["Biography","Crime","Drama"],"grave of the fireflies":["Drama"],"green book":["Biography","Comedy","Drama","Music"],"guarding stars":["Comedy","Drama","Romance"],"hamilton":["Biography","Drama","History","Musical"],"hansel & gretel's halloween":["Fantasy","Horror"],"harakiri":["Drama","Mystery"],"harry potter and the deathly hallows: part 2":["Adventure","Family","Fantasy","Mystery"],"heart of the beast":["Action","Adventure","Drama","Thriller"],"heartland":["Drama","Mystery","Thriller"],"heat":["Action","Crime","Drama"],"hexed":["Animation","Adventure","Comedy","Family","Fantasy"],"high and low":["Crime","Drama","Mystery","Thriller"],"home alone":["Comedy","Family"],"home alone 2: lost in new york":["Adventure","Comedy","Crime","Family"],"hope":["Action","Horror","Sci-Fi","Thriller"],"how the grinch stole christmas":["Comedy","Family","Fantasy"],"how to rob a bank":["Action","Comedy","Crime","Drama","Thriller"],"howl's moving castle":["Animation","Adventure","Family","Fantasy"],"hunting season":["Action","Crime","Drama","Mystery","Thriller"],"i play rocky":["Biography","Comedy","Drama","Sport"],"i swear":["Biography","Drama"],"ikiru":["Drama"],"incendies":["Drama","Mystery","War"],"inception":["Adventure","Sci-Fi","Thriller"],"indiana jones and the last crusade":["Adventure"],"inglourious basterds":["Drama","War"],"inside out":["Animation","Adventure","Comedy","Drama","Family","Fantasy"],"insidious: out of the further":["Horror","Mystery","Thriller"],"interstellar":["Adventure","Sci-Fi"],"iron man":["Action","Adventure","Sci-Fi"],"it's a wonderful life":["Drama","Family","Fantasy","Romance"],"joker":["Drama","Thriller"],"judgment at nuremberg":["Drama","History","War"],"jurassic park":["Adventure","Sci-Fi"],"kalki 2898-ad":["Action","Adventure","Fantasy","Sci-Fi"],"kill bill: the whole bloody affair":["Action","Crime","Thriller"],"kill bill: vol. 1":["Action","Crime","Thriller"],"klaus":["Animation","Adventure","Comedy","Family","Fantasy"],"l.a. confidential":["Crime","Drama","Mystery","Thriller"],"la bola negra":["Drama","History","Romance","War"],"lawrence of arabia":["Adventure","Biography","Drama","War"],"life is beautiful":["Comedy","Drama","Romance","War"],"like stars on earth":["Drama","Family"],"lock, stock and two smoking barrels":["Comedy","Crime"],"léon: the professional":["Action","Crime","Drama","Thriller"],"m":["Drama","History","Sport","War"],"madden":["Biography","Comedy","Drama","Sport"],"matchbox the movie":["Action","Adventure","Comedy"],"memento":["Mystery","Thriller"],"metropolis":["Drama","Sci-Fi"],"minions & monsters":["Animation","Adventure","Comedy","Family"],"moana":["Adventure","Comedy","Family","Fantasy","Musical"],"modern times":["Comedy","Drama","Romance"],"monty python and the holy grail":["Adventure","Comedy","Fantasy"],"motor city":["Action","Crime","Drama","Mystery","Thriller"],"mutiny":["Action","Crime","Thriller"],"never surrender":["Action","Crime","Drama","Thriller"],"no country for old men":["Crime","Drama","Thriller"],"north by northwest":["Action","Adventure","Drama","Mystery","Thriller"],"obsession":["Fantasy","Horror","Thriller"],"oldboy":["Action","Drama","Mystery","Thriller"],"once upon a time in america":["Documentary"],"once upon a time in the middle east":["Documentary"],"once upon a time in the west":["Short","Western"],"once upon a time in... hollywood":["Comedy","Drama"],"one flew over the cuckoo's nest":["Drama"],"oppenheimer":["Biography","Drama","History"],"other mommy":["Horror","Thriller"],"pan's labyrinth":["Drama","Fantasy","War"],"paper tiger":["Crime","Drama","Thriller"],"parasite":["Drama","Thriller"],"paths of glory":["Drama","War"],"perfect liars":["Drama","Romance","Thriller"],"primetime":["Biography","Comedy","Crime","Drama","Thriller"],"princess mononoke":["Animation","Adventure","Fantasy"],"prisoners":["Crime","Drama","Mystery","Thriller"],"project hail mary":["Adventure","Comedy","Sci-Fi"],"psycho":["Drama","Horror","Mystery","Thriller"],"pulp fiction":["Crime","Drama"],"raiders of the lost ark":["Adventure"],"ramayana":["Action","Adventure","Drama","Fantasy"],"ramayana: rise of a legend":["Action","Adventure","Drama","Fantasy"],"ran":["Action","Drama","War"],"rear window":["Drama","Mystery","Thriller"],"remain":["Drama","Fantasy","Mystery","Romance","Thriller"],"requiem for a dream":["Drama"],"reservoir dogs":["Crime","Drama","Thriller"],"resident evil":["Horror"],"rocky":["Drama","Sport"],"saving private ryan":["Drama","War"],"scarface":["Crime","Drama"],"schindler's list":["Biography","Drama","History"],"sense and sensibility":["Drama","Romance"],"seven":["Crime","Drama","Mystery","Thriller"],"seven samurai":["Action","Drama"],"shutter island":["Mystery","Thriller"],"singin' in the rain":["Comedy","Musical","Romance"],"snatch":["Comedy","Crime"],"some like it hot":["Comedy","Music","Romance"],"spider-man: across the spider-verse":["Animation","Action","Adventure","Family","Fantasy","Sci-Fi"],"spider-man: brand new day":["Action","Adventure"],"spider-man: into the spider-verse":["Animation","Action","Adventure","Family","Fantasy","Sci-Fi"],"spirited away":["Animation","Adventure","Family","Fantasy"],"star wars: episode iv - a new hope":["Short","Action","Adventure","Drama","Sci-Fi"],"star wars: episode v - the empire strikes back":["Adventure","Fantasy","Sci-Fi"],"star wars: episode vi - return of the jedi":["Action","Adventure","Fantasy","Sci-Fi"],"steps":["Animation","Adventure","Comedy","Family","Fantasy","Musical"],"street fighter":["Action"],"sunset boulevard":["Drama","Film-Noir"],"taxi driver":["Crime","Drama"],"terminator 2: judgment day":["Action","Adventure","Sci-Fi"],"the apartment":["Comedy","Drama","Romance"],"the batman":["Action","Crime","Mystery"],"the beast":["Action","Adventure","Drama","Thriller"],"the best of youth":["Drama"],"the cat in the hat":["Animation","Adventure","Comedy","Family","Fantasy"],"the child":["Drama"],"the christmas switch":["Comedy","Romance"],"the comeback king":["Comedy"],"the dark knight":["Crime","Thriller"],"the dark knight rises":["Crime","Thriller"],"the departed":["Crime","Drama","Thriller"],"the dog stars":["Action","Sci-Fi","Thriller"],"the drama":["Comedy","Drama","Romance"],"the elephant man":["Biography","Drama"],"the end of oak street":["Action","Adventure","Sci-Fi"],"the father":["Drama","Mystery"],"the fix":["Action","Thriller"],"the further mis-adventures of cliff booth":["Action","Comedy","Crime","Drama","Thriller"],"the godfather":["Crime","Drama"],"the godfather part ii":["Crime","Drama"],"the good, the bad and the ugly":["Comedy"],"the gospel of christmas":["Drama","Family","Music","Musical"],"the great dictator":["Comedy","Drama","War"],"the great escape":["Adventure","Drama","Thriller","War"],"the green mile":["Crime","Drama","Fantasy","Mystery"],"the housemaid":["Drama","Mystery","Thriller"],"the hunchback, soul of paris":["Drama"],"the hunger games":["Action","Adventure","Fantasy","Sci-Fi","Thriller"],"the hunger games: catching fire":["Action","Adventure","Romance","Sci-Fi","Thriller"],"the hunger games: mockingjay - part 1":["Action","Adventure","Sci-Fi","Thriller"],"the hunger games: mockingjay - part 2":["Action","Adventure","Sci-Fi","Thriller"],"the hunger games: sunrise on the reaping":["Action","Adventure","Fantasy","Sci-Fi","Thriller"],"the hunger games: the ballad of songbirds & snakes":["Action","Adventure","Sci-Fi"],"the hunt":["Drama","Mystery","Thriller"],"the intouchables":["Comedy","Drama"],"the invite":["Comedy","Drama"],"the kid":["Action","Adventure","Comedy","Drama","Family","Thriller"],"the last temptation of becky":["Action","Comedy","Horror","Thriller"],"the lion king":["Animation","Adventure","Drama","Family","Musical"],"the lives of others":["Documentary"],"the lord of the rings: the fellowship of the ring":["Adventure","Drama","Fantasy"],"the lord of the rings: the return of the king":["Adventure","Drama","Fantasy"],"the lord of the rings: the two towers":["Adventure","Drama","Fantasy"],"the man with the bag":["Action","Comedy","Family","Fantasy"],"the matrix":["Action","Sci-Fi"],"the mongoose":["Action","Thriller"],"the mosquito bowl":["Drama","History","Sport","War"],"the nightingale":["Drama","History","War"],"the odyssey":["Action","Adventure","Drama","Fantasy"],"the pianist":["Biography","Drama","Music","War"],"the prestige":["Drama","Mystery","Sci-Fi","Thriller"],"the secret in their eyes":["Drama","Mystery","Romance","Thriller"],"the shawshank redemption":["Drama"],"the shining":["Drama","Horror"],"the silence of the lambs":["Crime","Drama","Horror","Thriller"],"the sixth sense":["Drama","Mystery","Thriller"],"the social reckoning":["Biography","Drama","Thriller"],"the sting":["Comedy","Crime","Drama"],"the thing":["Horror","Mystery","Sci-Fi"],"the treasure of the sierra madre":["Adventure","Drama","Western"],"the truman show":["Comedy","Drama"],"the usual suspects":["Crime","Drama","Mystery","Thriller"],"the vanished":["Crime","Mystery","Thriller"],"the wolf of wall street":["Biography","Comedy","Crime","Drama"],"there will be blood":["Drama"],"to kill a mockingbird":["Crime","Drama"],"tony":["Biography","Comedy","Drama"],"top gun: maverick":["Action","Drama"],"toy story":["Animation","Adventure","Comedy","Family","Fantasy"],"toy story 3":["Animation","Adventure","Comedy","Family","Fantasy"],"toy story 5":["Animation","Adventure","Comedy","Family","Fantasy"],"trainspotting":["Crime","Drama"],"unforgiven":["Drama","Western"],"up":["Comedy","Drama"],"v for vendetta":["Action","Drama","Sci-Fi","Thriller"],"verity":["Crime","Drama","Mystery","Thriller"],"vertigo":["Mystery","Romance","Thriller"],"wall·e":["Animation","Adventure","Family","Sci-Fi"],"war of the worlds":["Action","Adventure","Sci-Fi"],"way of the warrior kid":["Action","Adventure","Comedy","Drama","Family","Thriller"],"whiplash":["Drama","Music"],"wicker":["Comedy","Drama","Fantasy","Romance"],"wild horse nine":["Action","Comedy","Crime","Drama","Thriller"],"wildwood":["Animation","Adventure","Fantasy"],"witness for the prosecution":["Crime","Drama","Mystery","Thriller"],"woman in the dunes":["Drama","Thriller"],"yojimbo":["Action","Drama","Thriller"],"you can see everything":["Documentary","Biography","Comedy","Crime"],"your name.":["Animation","Drama","Fantasy","Romance"]}};
const ALL = SITE.catalog.concat(SITE.anime).concat(SITE.streams || []).concat(SITE.sports || []);
ALL.forEach(function (t, i) { t._i = i; });

var PAGE = document.body.getAttribute('data-page') || 'home';
var imdbFilter = 'all';
var movieGenre = 'All';
var liveResults = [];
var searchTimer = null;
var apiLive = false;
var latestSearch = 0;

var input = document.getElementById('imdbSearchInput');
var searchBtn = document.getElementById('imdbSearchBtn');
var headerInput = document.getElementById('headerSearchInput');
var headerSearchBtn = document.getElementById('headerSearchBtn');
var resultsBox = document.getElementById('imdbResults');
var statusEl = document.getElementById('imdbStatus');
var clearBtn = document.getElementById('imdbClear');
var externalLink = document.getElementById('imdbExternal');
var playerTitle = document.getElementById('playerTitle');
var playerMeta = document.getElementById('playerMeta');
var heroBackdrop = document.getElementById('heroBackdrop');
var episodePanel = document.getElementById('episodePanel');
var seasonSelect = document.getElementById('seasonSelect');
var episodeList = document.getElementById('episodeList');
var currentTitle = null;
var currentBookmark = null;
var video = document.getElementById('realVideo');
var streamStatus = document.getElementById('streamStatus');
var hls = null;
var streamReady = false;
var externalSubs = [];
var currentStreamSrc = '';
var selectedTrack = 'off';
var secondaryTrack = 'off';   // second subtitle when Dual Subs is on
var dualSubs = false;
var localSubUrl = null;
var castReady = false;
var manualQuality = false;
var episodeData = null;      // seasons + episodes for the season currently shown
var currentSeason = null;    // season of the episode actually playing
var currentEpisode = null;   // episode number actually playing
var upNextTimer = null;

window.__onGCastApiAvailable = function (isAvailable) {
  castReady = false;
  if (!isAvailable || !window.cast || !window.cast.framework || !window.chrome || !window.chrome.cast) return;
  try {
    var ctx = window.cast.framework.CastContext.getInstance();
    ctx.setOptions({
      receiverApplicationId: window.chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
      autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
    });
    castReady = true;
  } catch (e) {}
};
if (window.cast && window.cast.framework) window.__onGCastApiAvailable(true);

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function byNewest(a, b) {
  return ((b.year || 0) - (a.year || 0)) || ((b.rating || 0) - (a.rating || 0));
}
function byRating(a, b) {
  return (b.rating || 0) - (a.rating || 0);
}

function posterPlaceholder(title) {
  return '<div class="w-full h-full flex flex-col items-center justify-center gap-2 p-3 text-center bg-surface-container-high">' +
    '<span class="material-symbols-outlined text-outline">movie</span>' +
    '<span class="font-code-telemetry text-[10px] leading-tight text-on-surface-variant break-words">' + esc(title || 'Untitled') + '</span></div>';
}
function posterFail(img) {
  var box = document.createElement('div');
  box.className = 'w-full h-full';
  box.innerHTML = posterPlaceholder((img.alt || '').replace(/ poster$/, ''));
  if (img.parentNode) img.parentNode.replaceChild(box, img);
}
function thumbUrl(u, width) {
  if (!u) return u;
  if (u.indexOf('m.media-amazon.com') < 0) return u;
  var w = width || 300;
  return String(u).replace(/\._V1_\.(jpg|jpeg|png|webp)/i, '._V1_QL75_UX' + w + '_.$1');
}
function posterBlock(t) {
  if (!t.poster) return posterPlaceholder(t.title);
  return '<img src="' + esc(thumbUrl(t.poster)) + '" alt="' + esc(t.title) + ' poster" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="posterFail(this)"/>';
}

/* Bookmarks live in localStorage so they survive reloads and work on every page. */
var BM_KEY = 'omnix_bookmarks';
function getBookmarks() {
  try {
    var arr = JSON.parse(localStorage.getItem(BM_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveBookmarks(list) {
  try { localStorage.setItem(BM_KEY, JSON.stringify(list)); } catch (e) {}
}
function titleId(t) {
  return t._i !== undefined ? String(t._i) : String(t.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
function titleBookmark(t) {
  if (!t) return null;
  return {
    id: 't:' + titleId(t), title: t.title || '', year: t.year || '', rating: t.rating || 0,
    poster: t.poster || '', type: t.anime ? 'anime' : (t.type === 'tv' ? 'tv' : 'movie'),
    kind: 'title', data: t, ep: null
  };
}
function episodeBookmark(t, s, e) {
  if (!t) return null;
  var ep = ((episodeData && episodeData.episodes) || []).filter(function (x) { return Number(x.number) === Number(e); })[0];
  return {
    id: 'e:' + titleId(t) + ':' + s + ':' + e,
    title: (t.title || '') + ' · S' + s + ' E' + e,
    year: t.year || '', rating: t.rating || 0,
    poster: (ep && ep.still) || t.poster || '',
    type: t.anime ? 'anime' : 'tv', kind: 'episode', data: t,
    ep: { s: Number(s), e: Number(e), name: ep ? ep.name : '' }
  };
}
function renderBookmarkButton() {
  var btn = document.getElementById('bookmarkBtn');
  if (!btn) return;
  var on = !!(currentBookmark && getBookmarks().some(function (b) { return b.id === currentBookmark.id; }));
  btn.classList.toggle('border-primary', on);
  btn.classList.toggle('text-primary', on);
  btn.classList.toggle('border-secondary/40', !on);
  btn.classList.toggle('text-secondary', !on);
  var icon = document.getElementById('bookmarkIcon');
  var label = document.getElementById('bookmarkLabel');
  if (icon) {
    icon.textContent = on ? 'bookmark' : 'bookmark_add';
    icon.style.fontVariationSettings = on ? "'FILL' 1" : "'FILL' 0";
  }
  if (label) label.textContent = on ? 'Bookmarked' : 'Add to Bookmarks';
  btn.setAttribute('title', on ? 'Remove from Bookmarks' : 'Add to Bookmarks');
}
function toggleBookmark() {
  if (!currentBookmark) { setStreamStatus('Select a title to bookmark.'); return; }
  var list = getBookmarks();
  var i = list.map(function (b) { return b.id; }).indexOf(currentBookmark.id);
  if (i >= 0) { list.splice(i, 1); setStreamStatus('Removed from Bookmarks.'); }
  else { list.unshift(JSON.parse(JSON.stringify(currentBookmark))); setStreamStatus('Added to Bookmarks.'); }
  saveBookmarks(list);
  renderBookmarkButton();
  if (PAGE === 'bookmarks') renderBookmarksGrid();
}
function renderBookmarksGrid() {
  var grid = document.getElementById('pageGrid');
  var empty = document.getElementById('bookmarkEmpty');
  var list = getBookmarks();
  if (grid) grid.innerHTML = list.map(function (b) {
    return gridCard(Object.assign({}, b, { _i: 'bm:' + b.id }));
  }).join('');
  if (empty) empty.classList.toggle('hidden', list.length > 0);
}

function resultCard(t) {
  var key = t._i !== undefined ? String(t._i) : 'live:' + encodeURIComponent(t.title);
  var rating = t.rating ? '★ ' + Number(t.rating).toFixed(1) : '—';
  return '<div class="imdb-card group relative rounded-xl bg-surface-container-low/80 backdrop-blur-md border border-[rgba(76,215,246,0.2)] p-2 hover:bg-surface-container-high hover:border-[rgba(76,215,246,0.5)] hover:shadow-[0_0_18px_-4px_rgba(76,215,246,0.5)] hover:-translate-y-0.5 transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="aspect-[2/3] rounded-lg overflow-hidden bg-surface-container-lowest">' + posterBlock(t) +
      '<div class="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[10px]">' + rating + '</div>' +
    '</div>' +
    '<div class="mt-2 font-label-md text-on-surface line-clamp-2 leading-snug">' + esc(t.title) + '</div>' +
    '<div class="flex items-center justify-between font-code-telemetry text-[10px] text-on-surface-variant"><span>' + esc(t.year || '—') + '</span>' + (t.anime ? '' : '<span class="text-secondary">' + (t.type === 'tv' ? 'TV' : 'MOVIE') + '</span>') + '</div>' +
    (t.url && !t.anime ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener" class="block mt-1 font-code-telemetry text-[10px] text-primary hover:underline" onclick="event.stopPropagation()">View details ↗</a>' : '') +
  '</div>';
}

function gridCard(t) {
  var key = String(t._i);
  return '<div class="imdb-card group flex flex-col rounded-2xl bg-surface-container-low/80 backdrop-blur-md border border-[rgba(76,215,246,0.2)] p-space-sm shadow-xl hover:border-[rgba(76,215,246,0.5)] hover:shadow-[0_0_24px_-4px_rgba(76,215,246,0.35)] hover:-translate-y-1 transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-surface-container-lowest mb-space-sm">' + posterBlock(t) +
      '<div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>' +
      '<div class="absolute top-2 left-2 px-2 py-0.5 rounded-full backdrop-blur-md font-code-telemetry text-code-telemetry flex items-center gap-1.5 ' + (t.ready ? 'bg-emerald-400/15 border border-emerald-400/40 text-emerald-300' : 'bg-secondary/15 border border-secondary/40 text-secondary') + '">' + (t.ready ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>▶ READY' : (t.anime ? 'ANIMES' : (t.type === 'tv' ? 'SERIES' : 'FEATURE'))) + '</div>' +
      '<div class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[13px]" style="font-variation-settings: \'FILL\' 1;">star</span>' + Number(t.rating || 0).toFixed(1) + '</div>' +
    '</div>' +
    '<div class="flex flex-col gap-1 px-1">' +
      '<span class="font-headline-sm text-headline-sm font-bold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">' + esc(t.title) + '</span>' +
      '<div class="font-code-telemetry text-code-telemetry text-on-surface-variant">' + esc(t.year || '—') + '</div>' +
    '</div>' +
  '</div>';
}

function fill(id, items) {
  var el = document.getElementById(id);
  if (el) el.innerHTML = items.map(gridCard).join('');
}

function renderGenreChips() {
  var box = document.getElementById('genreChips');
  if (!box) return;
  var preferred = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Biography', 'War', 'Sport', 'Western', 'Musical', 'Short', 'Film-Noir'];
  var counts = {};
  Object.keys(SITE.genres || {}).forEach(function (k) {
    (SITE.genres[k] || []).forEach(function (g) { counts[g] = (counts[g] || 0) + 1; });
  });
  var genres = preferred.filter(function (g) { return counts[g]; });
  Object.keys(counts).filter(function (g) { return preferred.indexOf(g) === -1; }).sort().forEach(function (g) { genres.push(g); });
  box.innerHTML = ['All'].concat(genres).map(function (g) {
    var active = g === movieGenre;
    return '<button type="button" data-genre="' + esc(g) + '" class="genre-chip shrink-0 rounded-full px-4 py-1.5 font-label-md text-label-md transition-colors ' +
      (active ? 'bg-[#03b5d3] text-white shadow-[0_0_16px_rgba(76,215,246,0.4)]' : 'bg-[#131224] border border-[rgba(255,255,255,0.08)] text-on-surface-variant hover:text-on-surface hover:border-[#22d3ee] hover:bg-[rgba(76,215,246,0.08)]') + '">' + esc(g) + '</button>';
  }).join('');
}

function renderGrids() {
  var recent = function (t) { return (t.year || 0) <= 2026 && (t.rating || 0) >= 7.5; };
  var ready = SITE.streams || [];
  var readyMovies = ready.filter(function (t) { return t.type === 'movie'; });
  var readyTv = ready.filter(function (t) { return t.type === 'tv'; });
  var movies = SITE.catalog.filter(function (t) { return t.type === 'movie' && recent(t); }).sort(byNewest);
  var tv = SITE.catalog.filter(function (t) { return t.type === 'tv' && recent(t); }).sort(byNewest);
  var anime = SITE.anime.slice().sort(byRating);
  var withReady = function (list, first) {
    var seen = {};
    return first.concat(list).filter(function (t) {
      var key = String(t.title || '').toLowerCase();
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
  };
  var byGenre = function (list) {
    if (movieGenre === 'All') return list;
    return list.filter(function (t) {
      var gs = (SITE.genres || {})[String(t.title || '').toLowerCase()] || [];
      return gs.indexOf(movieGenre) !== -1;
    });
  };
  if (PAGE === 'home') {
    fill('verifiedGrid', ready.slice(0, 8));
    fill('latestMovies', byGenre(withReady(movies, readyMovies)).slice(0, movieGenre === 'All' ? 8 : 40));
    fill('latestTv', withReady(tv, readyTv).slice(0, 8));
    fill('animeGrid', anime.slice(0, 8));
  } else if (PAGE === 'genre') {
    var heading = document.getElementById('genreHeading');
    if (heading) heading.textContent = (movieGenre === 'All' ? 'ALL MOVIES' : movieGenre.toUpperCase() + ' MOVIES');
    fill('pageGrid', byGenre(withReady(movies, readyMovies)).slice(0, 80));
  } else if (PAGE === 'movies') {
    fill('pageGrid', withReady(movies, readyMovies).slice(0, 80));
  } else if (PAGE === 'tv') {
    fill('pageGrid', withReady(tv, readyTv).slice(0, 80));
  } else if (PAGE === 'anime') {
    fill('pageGrid', anime.slice(0, 80));
  } else if (PAGE === 'live-sports') {
    fill('pageGrid', (SITE.sports || []).slice(0, 80));
  } else if (PAGE === 'bookmarks') {
    renderBookmarksGrid();
  }
}

function defaultStatus() {
  return '';
}

function setExternal(query) {
  if (!externalLink) return;
  var q = (query || '').trim();
  externalLink.classList.toggle('hidden', !q);
  if (q) externalLink.href = 'https://www.imdb.com/find/?q=' + encodeURIComponent(q);
}

function renderResults(list, label, query) {
  liveResults = list.filter(function (t) { return t.live; });
  resultsBox.innerHTML = list.length ? list.map(resultCard).join('') : '<div class="col-span-full py-8 text-center font-body-md text-on-surface-variant">No match in the catalog. Checking live…</div>';
  resultsBox.classList.toggle('hidden', !list.length && !label);
  clearBtn.classList.toggle('hidden', !label);
  setExternal(query);
  statusEl.textContent = label ? label : defaultStatus();
  renderDropdown(list, query);
}

function liveLookup(query) {
  var letter = (query.charAt(0) || 'a').toLowerCase();
  if (!/[a-z0-9]/.test(letter)) letter = 'a';
  var url = 'https://v2.sg.media-imdb.com/suggestion/' + letter + '/' + encodeURIComponent(query) + '.json';
  fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    var items = (data && data.d) ? data.d.filter(function (x) { return x.l && (x.qid === 'movie' || x.qid === 'tvSeries' || x.q === 'feature' || x.q === 'TV series'); }).slice(0, 24) : [];
    if (!items.length) { statusEl.textContent = 'No match found for “' + query + '”.'; renderDropdown([], query); return; }
    var list = items.map(function (x) {
      return { title: x.l, year: x.y || null, rating: null, poster: x.i ? x.i.imageUrl : '',
        type: (x.q === 'TV series' || x.qid === 'tvSeries') ? 'tv' : 'movie', live: true,
        url: x.id ? 'https://www.imdb.com/title/' + x.id + '/' : '' };
    }).filter(function (t) { return imdbFilter === 'all' || t.type === imdbFilter; });
    liveResults = list;
    resultsBox.innerHTML = list.map(resultCard).join('');
    resultsBox.classList.remove('hidden');
    statusEl.textContent = list.length + ' live match' + (list.length === 1 ? '' : 'es') + ' for “' + query + '”';
    renderDropdown(list, query);
  }).catch(function () {
    statusEl.textContent = 'No catalog match for “' + query + '”. Use “Search the web ↗” for any other title.';
    renderDropdown([], query);
  });
}

/* ---- Live search dropdown (header + mobile inputs) ---- */
var headerDropdown = document.getElementById('headerSearchDropdown');
var mobileDropdown = document.getElementById('mobileSearchDropdown');
var mobileInput = document.getElementById('mobileSearchInput');
var headerClearBtn = document.getElementById('headerSearchClear');
var mobileClearBtn = document.getElementById('mobileSearchClear');
var dropdownItems = [];
var dropdownIndex = -1;
var activeSearchInput = null; // 'header' | 'mobile' | 'panel'

function dropdownEl() {
  if (activeSearchInput === 'header') return headerDropdown;
  if (activeSearchInput === 'mobile') return mobileDropdown;
  return null;
}
function hideDropdowns() {
  [headerDropdown, mobileDropdown].forEach(function (d) { if (d) d.classList.add('hidden'); });
  dropdownItems = [];
  dropdownIndex = -1;
}
function closeMobileNav() {
  var nav = document.getElementById('mobileNav');
  if (nav) nav.classList.add('hidden');
  var btn = document.getElementById('mobileNavBtn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
function dropdownRow(t, i, active) {
  var type = t.anime ? 'ANIME' : (t.type === 'tv' ? 'TV' : 'MOVIE');
  return '<button type="button" data-dd="' + i + '" class="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ' +
    (active ? 'bg-primary/15' : 'hover:bg-surface-container-high') + '">' +
    '<span class="h-14 w-10 shrink-0 overflow-hidden rounded-md bg-surface-container-lowest">' +
    (t.poster ? '<img src="' + esc(thumbUrl(t.poster, 200)) + '" alt="" loading="lazy" class="h-full w-full object-cover" onerror="this.remove()"/>' : '') +
    '</span>' +
    '<span class="min-w-0 flex-1">' +
    '<span class="block truncate font-label-md text-label-md text-on-surface">' + esc(t.title || 'Untitled') + '</span>' +
    '<span class="block font-code-telemetry text-[11px] text-on-surface-variant">' + esc(t.year || '—') + ' · ' + type + '</span>' +
    '</span></button>';
}
function paintDropdown() {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = dropdownItems.map(function (t, i) { return dropdownRow(t, i, i === dropdownIndex); }).join('');
  dd.classList.remove('hidden');
}
function showDropdownLoading() {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = '<div class="flex items-center gap-2 px-3 py-3 font-body-sm text-body-sm text-on-surface-variant"><span class="w-3 h-3 rounded-full bg-primary animate-pulse"></span>Searching…</div>';
  dd.classList.remove('hidden');
}
function showDropdownEmpty(query) {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = '<div class="px-3 py-3 font-body-sm text-body-sm text-on-surface-variant">No results for “' + esc(query || '') + '”. Press Enter for the full search.</div>';
  dd.classList.remove('hidden');
}
/* Only render for the input the user is actually typing in, and only when
   the result still matches what is in that input — a late response from an
   earlier keystroke (or from a title already opened) must not reopen it. */
function renderDropdown(list, query) {
  var dd = dropdownEl();
  if (!dd) return;
  var q = (query || '').trim();
  var current = activeSearchInput === 'header' ? (headerInput && headerInput.value) :
    activeSearchInput === 'mobile' ? (mobileInput && mobileInput.value) : '';
  if (!q || (current || '').trim().toLowerCase() !== q.toLowerCase()) { hideDropdowns(); return; }
  dropdownItems = (list || []).slice(0, 8);
  dropdownIndex = -1;
  if (!dropdownItems.length) { showDropdownEmpty(q); return; }
  paintDropdown();
}
function syncSearchClearButtons() {
  if (headerClearBtn) headerClearBtn.classList.toggle('hidden', !(headerInput && headerInput.value));
  if (mobileClearBtn) mobileClearBtn.classList.toggle('hidden', !(mobileInput && mobileInput.value));
}
function clearSearchFrom(which) {
  var src = which === 'mobile' ? mobileInput : headerInput;
  if (input) input.value = '';
  if (headerInput) headerInput.value = '';
  if (mobileInput) mobileInput.value = '';
  hideDropdowns();
  syncSearchClearButtons();
  if (input) runSearch();
  if (src) src.focus();
}

function runSearch() {
  var display = (input.value || '').trim();
  var q = display.toLowerCase();
  var token = ++latestSearch;
  if (!q) { renderResults([], null, ''); return; }
  if (imdbFilter === 'anime') {
    var animeList = SITE.anime.filter(function (t) {
      var name = ((t.alias || t.title || '') + ' ' + (t.title || '')).toLowerCase();
      return !q || name.indexOf(q) !== -1;
    }).map(function (t) { return Object.assign({}, t, { live: true, anime: true }); })
      .sort(byRating).slice(0, 48);
    var animeLabel = animeList.length
      ? animeList.length + ' anime title' + (animeList.length === 1 ? '' : 's') + (q ? ' for “' + display + '”' : '')
      : 'No anime match for “' + display + '”';
    renderResults(animeList, animeLabel, display);
    return;
  }
  setExternal(display);
  if (apiLive) {
    statusEl.textContent = 'Searching the live catalog…';
    fetch('/api/search?q=' + encodeURIComponent(display) + '&type=' + encodeURIComponent(imdbFilter))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (token !== latestSearch) return;
        if (!data) { apiLive = false; runSearch(); return; }
        var list = data.results || [];
        var label = data.error ? ('Live search error: ' + data.error) :
          (list.length ? list.length + ' live result' + (list.length === 1 ? '' : 's') + ' for “' + display + '”' : 'No match for “' + display + '”');
        renderResults(list, label, display);
      })
      .catch(function () { if (token !== latestSearch) return; apiLive = false; runSearch(); });
    return;
  }
  var list = ALL.filter(function (t) {
    return (t.title || '').toLowerCase().indexOf(q) !== -1 && (imdbFilter === 'all' || t.type === imdbFilter);
  }).sort(byRating).slice(0, 48);
  renderResults(list, list.length ? list.length + ' result' + (list.length === 1 ? '' : 's') + ' in catalog for “' + display + '”' : 'No catalog match for “' + display + '” — checking live…', display);
  if (!list.length) liveLookup(display);
}

function selectTitle(t, season, episode) {
  if (!t) return;
  hideDropdowns();
  if (mobileInput) mobileInput.value = '';
  var deck = document.getElementById('playerDeck');
  if (deck) deck.classList.remove('home-idle');
  clearTimeout(searchTimer);
  latestSearch++;
  if (resultsBox) resultsBox.classList.add('hidden');
  if (input) input.value = '';
  if (headerInput) headerInput.value = '';
  if (externalLink) externalLink.classList.add('hidden');
  if (clearBtn) clearBtn.classList.add('hidden');
  currentTitle = t;
  currentBookmark = titleBookmark(t);
  renderBookmarkButton();
  episodeData = null;
  currentSeason = null;
  currentEpisode = null;
  cancelUpNext();
  syncNextButton();
  var name = t.alias || t.title || '';
  var isSeries = t.type ? t.type === 'tv' : !!t.anime;
  if (playerTitle) playerTitle.textContent = name;
  if (playerMeta) playerMeta.textContent =
    (isSeries ? (t.anime ? 'ANIMES SERIES' : 'TV SERIES') : (t.anime ? 'ANIMES FILM' : 'FEATURE FILM')) +
    (t.year ? ' • ' + t.year : '') + (t.rating ? ' • ★ ' + Number(t.rating).toFixed(1) : '');
  if (heroBackdrop && t.poster) heroBackdrop.style.backgroundImage = "url('" + thumbUrl(t.poster, 1200) + "')";
  statusEl.textContent = 'Loading ' + name + '…';
  if (deck && deck.scrollIntoView) deck.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
  if (isSeries) loadEpisodes(t); else hideEpisodes();
  playTitle(t, season, episode);
}

function hideEpisodes() {
  if (episodePanel) episodePanel.classList.add('hidden');
  episodeData = null;
  currentSeason = null;
  currentEpisode = null;
  syncNextButton();
}

function episodesUrl(t, season) {
  var lookup = t.alias || t.title || '';
  return '/api/episodes?q=' + encodeURIComponent(lookup) +
    '&type=' + encodeURIComponent(t.anime ? 'anime' : 'tv') +
    '&year=' + encodeURIComponent(t.year || '') +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (season ? '&s=' + encodeURIComponent(season) : '');
}

function renderEpisodes(d, playingSeason, playingEpisode) {
  episodeData = d;
  var s = playingSeason != null ? playingSeason : d.season;
  if (seasonSelect) {
    seasonSelect.innerHTML = (d.seasons || []).map(function (x) {
      return '<option value="' + esc(x.number) + '"' + (Number(x.number) === Number(s) ? ' selected' : '') + '>' + esc(x.name) + '</option>';
    }).join('');
    seasonSelect.value = String(s);
    seasonSelect.onchange = function () {
      currentSeason = seasonSelect.value;
      currentEpisode = null;
      loadEpisodes(currentTitle, seasonSelect.value);
    };
  }
  if (episodeList) {
    episodeList.innerHTML = (d.episodes || []).map(function (ep) {
      var active = Number(ep.number) === Number(playingEpisode);
      return '<button class="episode-item flex items-center gap-space-sm p-space-sm rounded-xl text-left transition-colors ' +
        (active ? 'bg-surface-container-high text-primary' : 'bg-surface-container-low hover:bg-surface-container-high') + '" data-s="' + esc(s) + '" data-e="' + esc(ep.number) + '">' +
        '<div class="relative w-28 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-container-lowest">' +
        (ep.still ? '<img src="' + esc(ep.still) + '" alt="" class="w-full h-full object-cover"/>' : '') + '</div>' +
        '<div class="flex flex-col min-w-0">' +
        '<span class="font-code-telemetry text-code-telemetry text-primary">EPISODE ' + esc(String(ep.number).padStart(2, '0')) + '</span>' +
        '<span class="font-label-md text-label-md text-on-surface truncate">' + esc(ep.name) + '</span>' +
        '</div></button>';
    }).join('');
  }
  if (playingEpisode != null && playerMeta && Number(playingEpisode) === Number(currentEpisode)) {
    var epNow = (d.episodes || []).filter(function (x) { return Number(x.number) === Number(playingEpisode); })[0];
    playerMeta.textContent = 'TV EPISODE' + (epNow && epNow.name ? ' • ' + epNow.name : '') + ' • S' + s + ' E' + playingEpisode;
  }
  syncNextButton();
}

function highlightEpisode(s, e) {
  currentSeason = s;
  currentEpisode = e;
  if (currentTitle) {
    currentBookmark = episodeBookmark(currentTitle, s, e);
    renderBookmarkButton();
    var epNow = ((episodeData && episodeData.episodes) || []).filter(function (x) { return Number(x.number) === Number(e); })[0];
    if (playerTitle) playerTitle.textContent = (currentTitle.title || '') + ' · S' + s + ' E' + e;
    if (playerMeta) playerMeta.textContent = 'TV EPISODE' + (epNow && epNow.name ? ' • ' + epNow.name : '') + ' • S' + s + ' E' + e;
  }
  if (seasonSelect) seasonSelect.value = String(s);
  document.querySelectorAll('.episode-item').forEach(function (b) {
    var active = Number(b.getAttribute('data-s')) === Number(s) && Number(b.getAttribute('data-e')) === Number(e);
    b.classList.toggle('bg-surface-container-high', active);
    b.classList.toggle('text-primary', active);
    b.classList.toggle('bg-surface-container-low', !active);
  });
  syncNextButton();
}

function loadEpisodes(t, season) {
  if (!episodePanel) return;
  episodePanel.classList.remove('hidden');
  if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">Loading episodes…</div>';
  fetch(episodesUrl(t, season)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.success) {
      if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">No episode list available.</div>';
      return;
    }
    renderEpisodes(d, season, currentEpisode);
  }).catch(function () {
    if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">Could not load episodes.</div>';
  });
}

// Resolve the next episode from the loaded season; at a season's end, point to
// the first episode of the next season (its number is fetched when played).
function nextEpisodeInfo() {
  if (!currentTitle || !episodeData) return null;
  var s = Number(currentSeason != null ? currentSeason : episodeData.season);
  var e = currentEpisode == null ? -1 : Number(currentEpisode);
  var eps = (episodeData.episodes || []).map(function (x) { return Number(x.number); })
    .filter(function (n) { return isFinite(n); }).sort(function (a, b) { return a - b; });
  if (isFinite(e)) {
    var inSeason = eps.filter(function (n) { return n > e; })[0];
    if (inSeason != null) return { s: s, e: inSeason };
  }
  var seasons = (episodeData.seasons || []).map(function (x) { return Number(x.number); })
    .filter(function (n) { return isFinite(n) && n > 0; }).sort(function (a, b) { return a - b; });
  var nextSeason = seasons.filter(function (n) { return n > s; })[0];
  if (nextSeason == null) return null;
  return { s: nextSeason, e: null };
}

function syncNextButton() {
  var btn = document.getElementById('nextEpisodeBtn');
  if (!btn) return;
  var series = currentTitle && (currentTitle.type === 'tv' || currentTitle.anime);
  btn.classList.toggle('hidden', !(series && nextEpisodeInfo()));
}

function upNextDescription() {
  var info = nextEpisodeInfo();
  if (!info) return '';
  var label = 'S' + info.s;
  if (info.e != null) {
    var ep = (episodeData.episodes || []).filter(function (x) { return Number(x.number) === Number(info.e); })[0];
    label += ' E' + info.e + (ep && ep.name ? ' · ' + ep.name : '');
  } else {
    label += ' · first episode';
  }
  return label;
}

function cancelUpNext() {
  if (upNextTimer) { clearInterval(upNextTimer); upNextTimer = null; }
  var toast = document.getElementById('upNextToast');
  if (toast) toast.classList.add('hidden');
}

function scheduleUpNext() {
  cancelUpNext();
  var toast = document.getElementById('upNextToast');
  var label = document.getElementById('upNextLabel');
  var count = document.getElementById('upNextCount');
  var desc = upNextDescription();
  if (!desc) return;
  if (!toast || !label || !count) { playNextEpisode(); return; }
  label.textContent = desc;
  toast.classList.remove('hidden');
  var left = 5;
  count.textContent = left + 's';
  upNextTimer = setInterval(function () {
    left--;
    if (left <= 0) { cancelUpNext(); playNextEpisode(); return; }
    count.textContent = left + 's';
  }, 1000);
}

// Play the next episode. When the loaded season is finished, fetch the next
// season's list and start its first episode, refreshing the Episodes panel.
function playNextEpisode() {
  var info = nextEpisodeInfo();
  if (!info) { setStreamStatus('You have reached the last episode.'); return false; }
  if (info.e != null) {
    highlightEpisode(info.s, info.e);
    playTitle(currentTitle, info.s, info.e);
    return true;
  }
  setStreamStatus('Loading season ' + info.s + '…', true);
  fetch(episodesUrl(currentTitle, info.s))
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.success || !(d.episodes || []).length) {
        setStreamStatus('No episodes found in season ' + info.s + '.');
        return;
      }
      var first = d.episodes.slice().sort(function (a, b) {
        return (Number(a.number) || 0) - (Number(b.number) || 0);
      })[0];
      renderEpisodes(d, info.s, first.number);
      highlightEpisode(info.s, first.number);
      playTitle(currentTitle, info.s, first.number);
    })
    .catch(function () { setStreamStatus('Could not load season ' + info.s + '.'); });
  return true;
}

function setStreamStatus(text, busy) {
  if (!streamStatus) return;
  streamStatus.textContent = text || '';
  streamStatus.classList.toggle('text-secondary', !!busy);
}

function clearSubtitles() {
  if (video) {
    Array.prototype.slice.call(video.querySelectorAll('track')).forEach(function (t) { t.remove(); });
    for (var i = 0; i < video.textTracks.length; i++) video.textTracks[i].mode = 'disabled';
  }
  if (localSubUrl) { try { URL.revokeObjectURL(localSubUrl); } catch (e) {} localSubUrl = null; }
  externalSubs = [];
  selectedTrack = 'off';
  secondaryTrack = 'off';
  renderCueOverlay();
  var menu = document.getElementById('subtitleMenu');
  if (menu) menu.classList.add('hidden');
}

function addExternalTracks() {
  if (!video) return;
  Array.prototype.slice.call(video.querySelectorAll('track')).forEach(function (t) { t.remove(); });
  externalSubs.forEach(function (s, i) {
    var el = document.createElement('track');
    el.kind = 'subtitles';
    el.label = s.label || 'Subtitle';
    el.srclang = s.lang || 'en';
    el.src = s.url;
    el.setAttribute('data-key', 'ext:' + i);
    video.appendChild(el);
  });
}

function subtitleList() {
  var list = [];
  if (hls && hls.subtitleTracks) {
    hls.subtitleTracks.forEach(function (t, i) {
      list.push({ key: 'hls:' + i, kind: 'hls', index: i, label: t.name || t.lang || ('Track ' + (i + 1)) });
    });
  }
  externalSubs.forEach(function (s, i) {
    list.push({ key: 'ext:' + i, kind: 'external', index: i, label: s.label || 'Subtitle' });
  });
  return list;
}

function selectedSubKeys() {
  var keys = [];
  if (selectedTrack && selectedTrack !== 'off' && selectedTrack !== 'upload') keys.push(selectedTrack);
  if (dualSubs && secondaryTrack && secondaryTrack !== 'off' && keys.indexOf(secondaryTrack) === -1) keys.push(secondaryTrack);
  return keys;
}

function textTrackForSubtitle(key) {
  if (!video) return null;
  if (key.indexOf('ext:') === 0) {
    var node = video.querySelector('track[data-key="' + key + '"]');
    return node && node.track ? node.track : null;
  }
  if (key.indexOf('hls:') === 0) {
    var info = (hls && hls.subtitleTracks) ? hls.subtitleTracks[Number(key.slice(4))] : null;
    if (!info) return null;
    var name = info.name || info.lang;
    for (var i = 0; i < video.textTracks.length; i++) {
      if (video.textTracks[i].label === name) return video.textTracks[i];
    }
  }
  return null;
}

function renderSubtitleMenu() {
  var menu = document.getElementById('subtitleMenu');
  if (!menu) return;
  var keys = selectedSubKeys();
  var html = '<div class="player-menu-head">Subtitles</div>' +
    '<button class="player-menu-item' + (keys.length === 0 ? ' active' : '') + '" data-track="off">Off</button>' +
    '<button class="player-menu-item flex items-center justify-between gap-2" data-dual-toggle="1">' +
    '<span>Dual Subs</span>' +
    '<span class="relative inline-flex h-4 w-8 shrink-0 items-center rounded-full transition-colors ' +
    (dualSubs ? 'bg-secondary' : 'bg-outline-variant') + '">' +
    '<span class="absolute left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform" style="transform:translateX(' +
    (dualSubs ? '16px' : '0px') + ')"></span></span></button>' +
    '<div class="my-1 h-px bg-white/10"></div>';
  subtitleList().forEach(function (t) {
    var on = keys.indexOf(t.key) !== -1;
    html += '<button class="player-menu-item flex items-center justify-between gap-2' + (on ? ' active' : '') +
      '" data-track="' + esc(t.key) + '"><span class="truncate">' + esc(t.label) + '</span>' +
      (dualSubs ? '<span class="material-symbols-outlined shrink-0 text-[14px] ' +
        (on ? 'text-secondary' : 'text-outline') + '">' + (on ? 'check_box' : 'check_box_outline_blank') + '</span>' : '') +
      '</button>';
  });
  html += '<button class="player-menu-item" data-track="upload">↑ Load subtitle file…</button>';
  menu.innerHTML = html;
}

// Turn the current selection into active text tracks. Only one embedded (HLS)
// subtitle can be decoded by the player at a time, so the first HLS track in
// the selection wins; downloaded tracks can always be shown alongside it.
function activateSubtitleTracks() {
  if (!video) return;
  var keys = selectedSubKeys();
  for (var i = 0; i < video.textTracks.length; i++) video.textTracks[i].mode = 'disabled';
  if (hls) { try { hls.subtitleTrack = -1; } catch (e) {} }
  var hlsActivated = false;
  keys.forEach(function (key) {
    if (key.indexOf('hls:') === 0) {
      if (!hlsActivated && hls) {
        try { hls.subtitleTrack = Number(key.slice(4)); } catch (e) {}
        hlsActivated = true;
      } else {
        var t = textTrackForSubtitle(key);
        if (t && t.cues && t.cues.length) { try { t.mode = 'hidden'; } catch (e) {} }
      }
    } else {
      var ext = textTrackForSubtitle(key);
      if (ext) { try { ext.mode = 'hidden'; } catch (e) {} }
    }
  });
  watchTextTracks();
  renderCueOverlay();
  setTimeout(function () { hideNativeCues(); renderCueOverlay(); }, 0);
  setTimeout(function () { hideNativeCues(); renderCueOverlay(); }, 500);
  renderSubtitleMenu();
  refreshSettings();
}

function applySubtitle(key) {
  selectedTrack = key;
  secondaryTrack = 'off';
  if (!video) return;
  if (key === 'upload') {
    var f = document.getElementById('subtitleFile');
    if (f) f.click();
    renderSubtitleMenu();
    return;
  }
  activateSubtitleTracks();
}

// Dual mode keeps the menu open so a second track can be picked.
function selectSubtitle(key) {
  if (key === 'off') {
    selectedTrack = 'off';
    secondaryTrack = 'off';
  } else if (selectedTrack === key) {
    selectedTrack = secondaryTrack;
    secondaryTrack = 'off';
  } else if (secondaryTrack === key) {
    secondaryTrack = 'off';
  } else if (!selectedTrack || selectedTrack === 'off') {
    selectedTrack = key;
  } else {
    secondaryTrack = key;
  }
  activateSubtitleTracks();
}

function loadSubtitles(subs) {
  clearSubtitles();
  externalSubs = (subs || []).filter(function (s) { return s && s.url; }).map(function (s) {
    return { label: s.label || 'Subtitle', lang: s.lang || '', rawUrl: s.url, url: '/api/subtitle?url=' + encodeURIComponent(s.url) };
  });
  addExternalTracks();
  renderSubtitleMenu();
}
window.loadSubtitles = loadSubtitles;

function qualityName(lvl) {
  var height = lvl && (lvl.height || parseInt(lvl.name || '', 10));
  if (!height) {
    var match = (currentStreamSrc || '').match(/\/(\d{3,4})p?\//);
    height = match ? Number(match[1]) : 0;
  }
  return height ? height + 'p' : 'Source';
}

function renderQualityMenu() {
  var menu = document.getElementById('qualityMenu');
  if (!menu) return;
  var levels = (hls && hls.levels) ? hls.levels : [];
  var active = -1;
  if (hls) active = manualQuality ? hls.currentLevel : hls.autoLevel;
  var html = '<div class="player-menu-head">Quality</div>' +
    '<button class="player-menu-item' + (active === -1 ? ' active' : '') + '" data-level="-1">Auto</button>';
  var ordered = levels.map(function (lvl, i) { return { i: i, lvl: lvl }; });
  ordered.sort(function (a, b) {
    var ha = Number(a.lvl && a.lvl.height) || 0;
    var hb = Number(b.lvl && b.lvl.height) || 0;
    if (hb !== ha) return hb - ha;
    return (Number(b.lvl && b.lvl.bitrate) || 0) - (Number(a.lvl && a.lvl.bitrate) || 0);
  });
  ordered.forEach(function (entry) {
    var i = entry.i;
    html += '<button class="player-menu-item' + (active === i ? ' active' : '') + '" data-level="' + i + '">' +
      qualityName(entry.lvl) + '</button>';
  });
  if (!levels.length) html += '<div class="player-menu-item" style="opacity:.6">Single quality stream</div>';
  menu.innerHTML = html;
}

function updateQualityLabel() {
  var el = document.getElementById('qualityLabel');
  if (!el) return;
  var lvl = -1;
  if (hls) lvl = manualQuality ? hls.currentLevel : hls.autoLevel;
  if (lvl >= 0 && hls.levels && hls.levels[lvl]) el.textContent = qualityName(hls.levels[lvl]);
  else el.textContent = 'AUTO';
}

/* ---- Player settings panel (gear icon) ---- */
var settingsView = 'main';
var cuePrefs = { size: 1.05, color: '#ffffff', bg: 'rgba(0,0,0,0.7)', offset: 0 };
try {
  var savedCuePrefs = JSON.parse(localStorage.getItem('aether-cue-prefs') || 'null');
  if (savedCuePrefs && typeof savedCuePrefs === 'object') {
    if (savedCuePrefs.size) cuePrefs.size = Number(savedCuePrefs.size) || cuePrefs.size;
    if (savedCuePrefs.color) cuePrefs.color = savedCuePrefs.color;
    if (savedCuePrefs.bg) cuePrefs.bg = savedCuePrefs.bg;
    if (typeof savedCuePrefs.offset === 'number') cuePrefs.offset = savedCuePrefs.offset;
  }
} catch (e) {}
function saveCuePrefs() {
  try { localStorage.setItem('aether-cue-prefs', JSON.stringify(cuePrefs)); } catch (e) {}
}
function applyCueStyle() {
  var st = document.getElementById('cuePrefs');
  if (!st) { st = document.createElement('style'); st.id = 'cuePrefs'; document.head.appendChild(st); }
  st.textContent = 'video::cue { font-size: ' + cuePrefs.size + 'em; color: ' + cuePrefs.color + '; background: ' + cuePrefs.bg + '; }' +
    '\n#subtitleOverlay { transform: translateY(-' + cuePrefs.offset + 'px); }' +
    '\n#subtitleOverlay span { font-size: ' + cuePrefs.size + 'em; color: ' + cuePrefs.color + '; background: ' + cuePrefs.bg + '; padding: 2px 8px; border-radius: 6px; }';
}
applyCueStyle();

/* ---- Subtitle text color picker ---- */
var textColorHue = 180, textColorSat = 0, textColorVal = 1;
var textColorPresets = [
  { c: '#ffffff', label: 'White' }, { c: '#5b9bd5', label: 'Blue' },
  { c: '#e8d44d', label: 'Yellow' }, { c: '#10b239', label: 'Green' }
];
function hexToRgb(hex) {
  var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!m) return [255, 255, 255];
  var n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hexToHsv(hex) {
  var rgb = hexToRgb(hex), r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
  var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0;
  if (d) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  return { h: h, s: max ? d / max : 0, v: max };
}
function hsvToHex(h, s, v) {
  var c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c, r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return '#' + [r, g, b].map(function (n) { return ('0' + Math.round((n + m) * 255).toString(16)).slice(-2); }).join('');
}
function syncTextColor() {
  var hsv = hexToHsv(cuePrefs.color);
  textColorHue = hsv.h; textColorSat = hsv.s; textColorVal = hsv.v;
}
function setTextColor(hex) {
  cuePrefs.color = hex;
  syncTextColor();
  applyCueStyle(); saveCuePrefs(); updateColorPicker();
}
function updateColorPicker(skipInputs) {
  var pure = hsvToHex(textColorHue, 1, 1);
  var white = document.getElementById('svWhite');
  var black = document.getElementById('svBlack');
  var thumb = document.getElementById('svThumb');
  var hue = document.getElementById('hueRange');
  var prev = document.getElementById('colorPreview');
  if (white) white.style.background = 'linear-gradient(to right, #fff, ' + pure + ')';
  if (black) black.style.background = 'linear-gradient(to top, #000, transparent)';
  if (thumb) {
    thumb.style.left = (textColorSat * 100) + '%';
    thumb.style.top = ((1 - textColorVal) * 100) + '%';
    thumb.style.background = cuePrefs.color;
  }
  if (hue) hue.value = String(Math.round(textColorHue));
  if (prev) prev.style.background = cuePrefs.color;
  var rgb = hexToRgb(cuePrefs.color);
  ['R', 'G', 'B'].forEach(function (key, i) {
    var el = document.getElementById('rgb' + key);
    if (el && !(skipInputs && document.activeElement === el)) el.value = String(rgb[i]);
  });
  var swatches = document.querySelectorAll('#textColorSwatches [data-color]');
  for (var i = 0; i < swatches.length; i++) {
    var active = swatches[i].getAttribute('data-color').toLowerCase() === String(cuePrefs.color).toLowerCase();
    swatches[i].classList.toggle('ring-2', active);
    swatches[i].classList.toggle('ring-secondary', active);
  }
}
function textColorPickerHtml() {
  var sw = textColorPresets.map(function (p) {
    return '<button type="button" data-color="' + p.c + '" title="' + p.label + '" class="h-7 w-7 rounded-full border border-white/25" style="background:' + p.c + '"></button>';
  }).join('');
  return '<div class="mb-3">' +
    '<div class="mb-1.5 font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant">Text color</div>' +
    '<div class="flex items-center gap-3">' +
      '<div id="textColorSwatches" class="flex items-center gap-2">' + sw + '</div>' +
      '<button id="customColorToggle" type="button" title="Pick custom color" aria-label="Pick custom color" aria-expanded="false" class="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-surface-container-high text-secondary hover:bg-surface-container-highest hover:text-on-surface">' +
        '<span class="material-symbols-outlined text-[18px]" style="font-variation-settings: \'FILL\' 1;">palette</span>' +
        '<span id="customColorArrow" class="material-symbols-outlined absolute -bottom-1.5 text-[13px] text-on-surface-variant">arrow_drop_down</span>' +
      '</button>' +
    '</div>' +
    '<div id="customColorPanel" class="hidden mt-2">' +
      '<div id="svBox" class="relative mt-2 h-24 w-full cursor-crosshair overflow-hidden rounded-lg border border-white/10">' +
        '<div id="svWhite" class="absolute inset-0"></div><div id="svBlack" class="absolute inset-0"></div>' +
        '<div id="svThumb" class="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"></div>' +
      '</div>' +
      '<input id="hueRange" type="range" min="0" max="360" step="1" class="mt-2 h-1.5 w-full cursor-pointer"/>' +
      '<div class="mt-2 flex items-center gap-2">' +
        '<button id="eyedropperBtn" type="button" title="Pick color from screen" class="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-high hover:text-secondary"><span class="material-symbols-outlined text-[18px]">colorize</span></button>' +
        '<span id="colorPreview" class="h-6 w-6 shrink-0 rounded-full border border-white/30"></span>' +
        ['R', 'G', 'B'].map(function (k) {
          return '<input id="rgb' + k + '" type="number" min="0" max="255" title="' + k + '" class="w-full rounded-lg bg-surface-container-high px-1 py-1 text-center font-code-telemetry text-[11px] text-on-surface outline-none focus:ring-1 focus:ring-secondary"/>';
        }).join('') +
      '</div>' +
    '</div>' +
  '</div>';
}
function bindTextColorPicker() {
  syncTextColor();
  updateColorPicker();
  var customToggle = document.getElementById('customColorToggle');
  var customPanel = document.getElementById('customColorPanel');
  var customArrow = document.getElementById('customColorArrow');
  if (customToggle && customPanel) {
    customToggle.addEventListener('click', function () {
      var willOpen = customPanel.classList.contains('hidden');
      customPanel.classList.toggle('hidden', !willOpen);
      customToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (customArrow) customArrow.textContent = willOpen ? 'arrow_drop_up' : 'arrow_drop_down';
    });
  }
  var box = document.getElementById('svBox');
  function pickFromBox(e) {
    if (!box) return;
    var r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    textColorSat = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    textColorVal = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
    cuePrefs.color = hsvToHex(textColorHue, textColorSat, textColorVal);
    applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
  }
  if (box) {
    box.addEventListener('pointerdown', function (e) {
      if (box.setPointerCapture) box.setPointerCapture(e.pointerId);
      pickFromBox(e);
      box.onpointermove = function (ev) { if (ev.buttons) pickFromBox(ev); };
    });
    box.addEventListener('pointerup', function () { box.onpointermove = null; });
  }
  var hue = document.getElementById('hueRange');
  if (hue) hue.addEventListener('input', function () {
    textColorHue = Number(hue.value);
    cuePrefs.color = hsvToHex(textColorHue, textColorSat, textColorVal);
    applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
  });
  var swatches = document.querySelectorAll('#textColorSwatches [data-color]');
  for (var i = 0; i < swatches.length; i++) {
    (function (btn) {
      btn.addEventListener('click', function () { setTextColor(btn.getAttribute('data-color')); });
    })(swatches[i]);
  }
  ['R', 'G', 'B'].forEach(function (k) {
    var el = document.getElementById('rgb' + k);
    if (!el) return;
    el.addEventListener('input', function () {
      var val = Math.max(0, Math.min(255, Number(el.value) || 0));
      var rgb = hexToRgb(cuePrefs.color);
      rgb[k === 'R' ? 0 : k === 'G' ? 1 : 2] = val;
      cuePrefs.color = '#' + rgb.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
      syncTextColor(); applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
    });
  });
  var eye = document.getElementById('eyedropperBtn');
  if (eye) {
    if (!window.EyeDropper) eye.style.display = 'none';
    else eye.addEventListener('click', async function () {
      try { var res = await new window.EyeDropper().open(); setTextColor(res.sRGBHex); } catch (err) {}
    });
  }
}

/* Draw cues ourselves so the vertical offset can move them. Native rendering is
   suppressed by keeping the active text track in "hidden" mode. */
function hideNativeCues() {
  if (!video) return;
  for (var i = 0; i < video.textTracks.length; i++) {
    var t = video.textTracks[i];
    if (t.mode === 'showing') { try { t.mode = 'hidden'; } catch (e) {} }
  }
}
function renderCueOverlay() {
  var layer = document.getElementById('subtitleOverlay');
  if (!layer) return;
  var groups = [];
  if (video) {
    selectedSubKeys().forEach(function (key) {
      var t = textTrackForSubtitle(key);
      if (!t || (t.mode !== 'hidden' && t.mode !== 'showing')) return;
      var cues = t.activeCues;
      if (!cues || !cues.length) return;
      var lines = Array.prototype.map.call(cues, function (c) {
        return (c.text || '').replace(/<[^>]*>/g, '');
      }).filter(function (line) { return !!line; });
      if (lines.length) groups.push(lines);
    });
  }
  layer.innerHTML = groups.map(function (lines) {
    return '<div>' + lines.map(function (line) { return '<span>' + esc(line) + '</span>'; }).join('') + '</div>';
  }).join('');
}
function watchTextTracks() {
  if (!video || video.__cueTracksWatched) return;
  video.__cueTracksWatched = true;
  var attach = function (t) {
    if (t.__cueWatched) return;
    t.__cueWatched = true;
    t.addEventListener('cuechange', renderCueOverlay);
  };
  for (var i = 0; i < video.textTracks.length; i++) attach(video.textTracks[i]);
  video.textTracks.addEventListener('addtrack', function (e) { attach(e.track); hideNativeCues(); });
  video.textTracks.addEventListener('change', function () { hideNativeCues(); renderCueOverlay(); });
  video.addEventListener('timeupdate', renderCueOverlay);
}
watchTextTracks();

function currentQualityValue() {
  var lvl = -1;
  if (hls) lvl = manualQuality ? hls.currentLevel : hls.autoLevel;
  if (lvl >= 0 && hls.levels && hls.levels[lvl]) return qualityName(hls.levels[lvl]);
  return 'Auto';
}
function currentSubtitleValue() {
  var keys = selectedSubKeys();
  if (!keys.length) return selectedTrack === 'upload' ? 'Uploaded' : 'Off';
  var names = keys.map(function (key) {
    var t = subtitleList().filter(function (x) { return x.key === key; })[0];
    return t ? t.label : key;
  });
  return names.join(' + ');
}
function refreshSettings() {
  var m = document.getElementById('settingsMenu');
  if (m && !m.classList.contains('hidden')) renderSettingsMenu();
}

function settingsTile(action, glyph, label, value, dim) {
  return '<button type="button" data-settings="' + action + '"' + (dim ? ' disabled' : '') +
    ' class="flex min-h-[3.5rem] w-full flex-col justify-between gap-1 rounded-[18px] border p-2.5 text-left transition-colors duration-200 ' +
    (dim ? 'cursor-not-allowed border-white/5 bg-white/[0.02] opacity-40' : 'cursor-pointer border-white/10 bg-white/[0.04] hover:border-primary/40 hover:bg-white/[0.08]') + '">' +
    '<span class="flex min-w-0 items-center gap-1.5 font-code-telemetry text-[11px] font-semibold text-on-surface-variant">' +
    (label === 'Quality'
      ? '<span class="rounded-md bg-primary-container px-1.5 py-1 text-[10px] font-bold leading-none text-on-primary-container">HQ</span>'
      : '<span class="material-symbols-outlined text-[15px] text-secondary">' + glyph + '</span>') +
    '<span class="truncate">' + label + '</span></span>' +
    '<span class="truncate text-[15px] font-bold text-on-surface">' + esc(value) + '</span></button>';
}
function settingsRow(action, glyph, label, opts) {
  opts = opts || {};
  var right;
  if (opts.toggle) {
    right = '<span role="switch" aria-checked="' + (opts.on ? 'true' : 'false') + '" class="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ' +
      (opts.on ? 'bg-primary' : 'bg-surface-container-high') + '">' +
      '<span class="absolute left-0.5 top-0.5 block h-5 w-5 rounded-full bg-on-primary transition-transform duration-200 ' + (opts.on ? 'translate-x-5' : '') + '"></span></span>';
  } else {
    right = (opts.value ? '<span class="truncate font-code-telemetry text-[11px] text-on-surface-variant">' + esc(opts.value) + '</span>' : '') +
      '<span class="material-symbols-outlined text-base text-on-surface-variant">chevron_right</span>';
  }
  return '<button type="button" data-settings="' + action + '"' + (opts.dim ? ' disabled' : '') +
    ' class="group/row flex min-h-8 w-full items-center justify-between gap-3 rounded-xl px-3 py-0.5 text-left text-label-md transition-colors duration-200 ' +
    (opts.dim ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:bg-surface-container-high hover:text-primary') + '">' +
    '<span class="flex min-w-0 items-center gap-3"><span class="grid w-6 shrink-0 place-items-center">' +
    '<span class="material-symbols-outlined text-base text-on-surface">' + glyph + '</span></span>' +
    '<span class="truncate">' + label + '</span></span>' + right + '</button>';
}
function settingsHeader(title) {
  return '<div class="mb-2 flex items-center gap-2">' +
    '<button type="button" data-settings="back" class="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container-high hover:text-primary">' +
    '<span class="material-symbols-outlined text-[20px]">arrow_back</span></button>' +
    '<span class="font-code-telemetry text-code-telemetry text-secondary">' + esc(title) + '</span></div>';
}
function settingsGroup(title, items, key, current) {
  var html = '<div class="mb-3"><div class="mb-1.5 font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant">' + esc(title) + '</div><div class="flex flex-wrap gap-1.5">';
  items.forEach(function (it) {
    var active = String(current) === String(it.v);
    html += '<button type="button" data-settings="' + key + '" data-value="' + esc(it.v) + '"' +
      ' class="rounded-lg px-2.5 py-1.5 font-code-telemetry text-[11px] transition-colors ' +
      (active ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest') + '">' + esc(it.label) + '</button>';
  });
  return html + '</div></div>';
}

function renderSettingsMenu() {
  var menu = document.getElementById('settingsMenu');
  if (!menu) return;
  var html = '';
  if (settingsView === 'playback') {
    var rate = (video && video.playbackRate) ? video.playbackRate : 1;
    html = settingsHeader('Playback Settings') +
      '<div class="font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant mb-1.5">Speed</div>' +
      settingsGroup('', [
        { v: '0.5', label: '0.5×' }, { v: '0.75', label: '0.75×' }, { v: '1', label: '1×' },
        { v: '1.25', label: '1.25×' }, { v: '1.5', label: '1.5×' }, { v: '2', label: '2×' }
      ], 'speed', rate);
  } else if (settingsView === 'subtitle') {
    html = settingsHeader('Subtitle Settings') +
      settingsGroup('Text size', [
        { v: '0.8', label: 'Small' }, { v: '1.05', label: 'Normal' }, { v: '1.4', label: 'Large' }
      ], 'cue-size', cuePrefs.size) +
      textColorPickerHtml() +
      settingsGroup('Background', [
        { v: 'rgba(0,0,0,0.7)', label: 'Strong' }, { v: 'rgba(0,0,0,0.45)', label: 'Soft' }, { v: 'transparent', label: 'None' }
      ], 'cue-bg', cuePrefs.bg) +
      settingsGroup('Vertical offset', [
        { v: '-66', label: 'Down 66' }, { v: '-33', label: 'Down 33' }, { v: '0', label: 'Default' },
        { v: '33', label: 'Up 33' }, { v: '66', label: 'Up 66' }, { v: '99', label: 'Up 99' }
      ], 'cue-offset', cuePrefs.offset) +
      settingsRow('toggle-subs', 'subtitles', 'Enable Subtitles', { toggle: true, on: selectedSubKeys().length > 0 });
  } else if (settingsView === 'watchparty') {
    html = settingsHeader('Watch Party') +
      '<div class="flex flex-col items-center gap-2 px-3 py-5 text-center">' +
      '<span class="material-symbols-outlined text-3xl text-on-surface-variant">groups</span>' +
      '<span class="font-body-sm text-body-sm text-on-surface-variant">Watch Party is not available in this player.</span></div>';
  } else {
    settingsView = 'main';
    html = '<div class="grid grid-cols-2 gap-2">' +
      settingsTile('quality', 'hd', 'Quality', currentQualityValue()) +
      settingsTile('server', 'dns', 'Server', 'Source') +
      settingsTile('subtitles', 'subtitles', 'Subtitles', currentSubtitleValue()) +
      settingsTile('audio', 'volume_up', 'Audio', 'Default', true) +
      '</div>' +
      '<div class="mt-2 flex flex-col gap-0">' +
      settingsRow('download', 'download', 'Download', { dim: true }) +
      settingsRow('watchparty', 'groups', 'Watch Party') +
      '<div class="my-1 h-px bg-white/[0.08]"></div>' +
      settingsRow('toggle-subs', 'subtitles', 'Enable Subtitles', { toggle: true, on: selectedSubKeys().length > 0 }) +
      settingsRow('playback', 'slow_motion_video', 'Playback Settings') +
      settingsRow('subtitle', 'closed_caption', 'Subtitle Settings') +
      '</div>';
  }
  menu.innerHTML = html;
  if (settingsView === 'subtitle') bindTextColorPicker();
}

function clearStream() {
  streamReady = false;
  window.__aetherStreamReady = false;
  clearSubtitles();
  if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
  if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.classList.add('hidden'); }
  currentStreamSrc = '';
  window.__currentStreamSrc = '';
  var ql = document.getElementById('qualityLabel');
  if (ql) ql.textContent = 'AUTO';
  manualQuality = false;
  ['castBtn', 'pipBtn'].forEach(function (id) {
    var btn = document.getElementById(id);
    var glyph = btn && btn.querySelector('.material-symbols-outlined');
    if (glyph) glyph.textContent = id === 'castBtn' ? 'cast' : 'picture_in_picture_alt';
  });
  if (heroBackdrop) heroBackdrop.style.opacity = '1';
  var chassis = document.getElementById('playerChassis');
  if (chassis) chassis.classList.remove('streaming');
}

function attachStream(src, alts, subs, source) {
  if (!video) return;
  var play = function () { video.play().catch(function () {}); };
  currentStreamSrc = src;
  window.__currentStreamSrc = src;
  video.classList.remove('hidden');
  if (window.Hls && window.Hls.isSupported()) {
    hls = new window.Hls({ enableWorker: true });
    hls.loadSource(src);
    hls.attachMedia(video);
    hls.on(window.Hls.Events.MANIFEST_PARSED, play);
    hls.on(window.Hls.Events.MANIFEST_PARSED, function () { updateQualityLabel(); renderQualityMenu(); });
    hls.on(window.Hls.Events.LEVEL_SWITCHED, function () { updateQualityLabel(); renderQualityMenu(); });
    if (window.Hls.Events.FRAG_LOADED) hls.on(window.Hls.Events.FRAG_LOADED, function (evt, data) {
      if (!window.__aetherStatsFrag || !data) return;
      var stats = (data.frag && data.frag.stats) || data.stats || {};
      var bytes = stats.loaded || (data.payload && data.payload.byteLength) || 0;
      var load = stats.loading || {};
      var ms = (load.end || 0) - (load.start || 0);
      if (bytes > 0 && ms > 0) window.__aetherStatsFrag(bytes, ms);
    });
    hls.on(window.Hls.Events.SUBTITLE_TRACKS_UPDATED, function () {
      renderSubtitleMenu();
      if (selectedSubKeys().some(function (key) { return key.indexOf('hls:') === 0; })) activateSubtitleTracks();
    });
    hls.on(window.Hls.Events.ERROR, function (evt, data) {
      if (window.__aetherStatsError) window.__aetherStatsError();
      if (data && data.fatal) {
        var next = (alts || []).shift();
        if (next) { setStreamStatus('Switching to a backup server…', true); attachStream(next, alts, subs, source); }
        else setStreamStatus('Stream stopped. Press Retry to find another server.');
      }
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = src;
    video.addEventListener('loadedmetadata', play, { once: true });
  } else {
    setStreamStatus('This browser cannot play HLS — try a different browser.');
    return;
  }
  streamReady = true;
  window.__aetherStreamReady = true;
  loadSubtitles(subs);
  updateQualityLabel();
  renderQualityMenu();
  if (heroBackdrop) heroBackdrop.style.opacity = '0.12';
  var chassis = document.getElementById('playerChassis');
  if (chassis) chassis.classList.add('streaming');
  setStreamStatus('Now playing' + (source === 'saved' ? ' · saved stream' : '') + ((alts && alts.length) ? ' · ' + alts.length + ' backup server(s)' : ''));
  if (statusEl && currentTitle) statusEl.textContent = 'Now playing ' + (currentTitle.alias || currentTitle.title);
}

function playTitle(t, season, episode) {
  if (!video || !t) return;
  cancelUpNext();
  if (season != null && episode != null) highlightEpisode(season, episode);
  clearStream();
  var kind = t.anime ? 'anime' : (t.type === 'tv' ? 'tv' : 'movie');
  var lookup = t.alias || t.title || '';
  var url = '/api/watch?q=' + encodeURIComponent(lookup) +
    '&type=' + encodeURIComponent(kind) +
    '&year=' + encodeURIComponent(t.year || '') +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (t.id ? '&imdb=' + encodeURIComponent(t.id) : '') +
    (t.imdbId ? '&imdb=' + encodeURIComponent(t.imdbId) : '') +
    (season ? '&s=' + encodeURIComponent(season) : '') +
    (episode ? '&e=' + encodeURIComponent(episode) : '');
  window.__lastStreamUrl = url;
  setStreamStatus('Finding a stream for ' + (t.alias || t.title) + (episode ? ' S' + season + ' E' + episode : '') + '…', true);
  fetch(url)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.success) {
        setStreamStatus('No stream right now' + (d && d.error ? ' — ' + d.error : '') + '. Press Retry.');
        return;
      }
      attachStream(d.url, (d.alternates || []).slice(), d.subtitles || [], d.source);
    })
    .catch(function () {
      if (window.__aetherStatsNetError) window.__aetherStatsNetError();
      setStreamStatus('Stream server unavailable. Start the app with start.bat, then Retry.');
    });
}

function retryStream() {
  if (!window.__lastStreamUrl) return;
  var url = window.__lastStreamUrl + (window.__lastStreamUrl.indexOf('&refresh=') === -1 ? '&refresh=1' : '');
  clearStream();
  setStreamStatus('Looking for another server…', true);
  fetch(url)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (d && d.success) attachStream(d.url, (d.alternates || []).slice(), d.subtitles || [], d.source);
      else setStreamStatus('Still no stream — press Retry to try again shortly.');
    })
    .catch(function () { setStreamStatus('Stream server unavailable.'); });
}
window.retryStream = retryStream;
['retryStreamBtnTop', 'retryStreamBtn'].forEach(function (id) {
  var btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', function () { retryStream(); });
});
var nextEpisodeBtn = document.getElementById('nextEpisodeBtn');
if (nextEpisodeBtn) nextEpisodeBtn.addEventListener('click', function () { playNextEpisode(); });
var bookmarkBtn = document.getElementById('bookmarkBtn');
if (bookmarkBtn) bookmarkBtn.addEventListener('click', toggleBookmark);
var upNextPlayBtn = document.getElementById('upNextPlayBtn');
if (upNextPlayBtn) upNextPlayBtn.addEventListener('click', function () { cancelUpNext(); playNextEpisode(); });
var upNextCancelBtn = document.getElementById('upNextCancelBtn');
if (upNextCancelBtn) upNextCancelBtn.addEventListener('click', function () {
  cancelUpNext();
  setStreamStatus('Autoplay cancelled.');
});

(function initMediaPlayer() {
  var v = document.getElementById('realVideo');
  if (!v) return;
  var chassis = document.getElementById('playerChassis');
  var controls = document.getElementById('playerControls');
  var bigOverlay = document.getElementById('bigPlayOverlay');
  var bigPlay = document.getElementById('bigPlayBtn');
  var playBtn = document.getElementById('playPauseBtn');
  var seek = document.getElementById('seekBar');
  var timeLabel = document.getElementById('timeLabel');
  var muteBtn = document.getElementById('muteBtn');
  var volume = document.getElementById('volumeBar');
  var fsBtn = document.getElementById('fullscreenBtn');
  var ccBtn = document.getElementById('ccBtn');
  var qualityBtn = document.getElementById('qualityBtn');
  var settingsBtn = document.getElementById('settingsBtn');
  var castBtn = document.getElementById('castBtn');
  var pipBtn = document.getElementById('pipBtn');
  var fileInput = document.getElementById('subtitleFile');
  var hideTimer = null;
  var menuOpen = false;

  function fmt(seconds) {
    var s = Math.max(0, Math.floor(seconds || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function icon(btn, name) {
    var el = btn && btn.querySelector('.material-symbols-outlined');
    if (el) el.textContent = name;
  }
  function sync() {
    icon(playBtn, v.paused ? 'play_arrow' : 'pause');
    if (bigOverlay) bigOverlay.classList.toggle('hidden', streamReady || !v.paused);
    var dur = v.duration || 0;
    if (seek) seek.value = dur ? Math.round((v.currentTime / dur) * 1000) : 0;
    if (timeLabel) timeLabel.textContent = fmt(v.currentTime) + ' / ' + fmt(dur);
  }
  function closeMenus() {
    ['subtitleMenu', 'qualityMenu', 'settingsMenu', 'clipPanel', 'statsPanel'].forEach(function (id) {
      var m = document.getElementById(id);
      if (m) m.classList.add('hidden');
    });
    if (window.__aetherStatsStop) window.__aetherStatsStop();
    menuOpen = false;
  }
  function toggleMenu(id) {
    var menu = document.getElementById(id);
    if (!menu) return;
    var open = menu.classList.contains('hidden');
    closeMenus();
    clearTimeout(hideTimer);
    if (controls) controls.classList.remove('opacity-0');
    if (open) { menu.classList.remove('hidden'); menuOpen = true; }
  }

  /* ---- Connection & playback statistics ---- */
  (function statsPanelModule() {
    var panel = document.getElementById('statsPanel');
    var btn = document.getElementById('statsBtn');
    var closeBtn = document.getElementById('statsCloseBtn');
    if (!panel || !btn) return;
    var ids = ['statDownload', 'statThroughput', 'statLatency', 'statConnection', 'statBuffer', 'statResolution', 'statQualities', 'statBitrate', 'statDropped', 'statStalls', 'statSpeed', 'statFps', 'statErrors', 'statNote'];
    var els = {};
    ids.forEach(function (id) { els[id] = document.getElementById(id); });
    var COLORS = ['text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400'];
    var STATE_CLASS = ['text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400'];
    var state = {
      stalls: [], stallMs: 0, waitStart: 0, frags: [], testDown: null,
      latency: null, latencyAt: 0, netErrors: 0, streamErrors: 0,
      timer: null, netTimer: null, lastSample: 0, sample: [],
      fpsFrames: 0, fpsTime: 0, fpsValue: null, smoothed: null, statusIdx: 1
    };

    function put(id, text, idx) {
      var el = els[id];
      if (!el) return;
      el.textContent = text;
      el.classList.remove('text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400');
      if (typeof idx === 'number' && idx >= 0 && idx < COLORS.length) el.classList.add(COLORS[idx]);
    }
    function na(value) { return value === null || value === undefined || (typeof value === 'number' && !isFinite(value)); }
    function level() {
      if (!hls || !hls.levels || !hls.levels.length) return null;
      var i = hls.currentLevel >= 0 ? hls.currentLevel : (hls.autoLevel >= 0 ? hls.autoLevel : -1);
      return hls.levels[i] || null;
    }
    function bufferHealth() {
      try {
        if (!v.buffered || !v.buffered.length) return null;
        for (var i = 0; i < v.buffered.length; i++) {
          if (v.currentTime >= v.buffered.start(i) - 0.1 && v.currentTime <= v.buffered.end(i)) {
            return Math.max(0, v.buffered.end(i) - v.currentTime);
          }
        }
      } catch (e) {}
      return null;
    }
    function streamDownload() {
      var now = performance.now();
      state.frags = state.frags.filter(function (s) { return now - s.t < 15000; });
      if (!state.frags.length) return null;
      var bytes = 0, ms = 0;
      state.frags.forEach(function (s) { bytes += s.bytes; ms += s.ms; });
      return bytes > 0 && ms > 0 ? (bytes * 8) / (ms / 1000) / 1000000 : null;
    }
    function recent(list, ms) {
      var now = performance.now();
      return list.filter(function (x) { return now - x.t <= ms; });
    }
    function spread(values) {
      if (!values.length) return 0;
      var mean = values.reduce(function (a, b) { return a + b; }, 0) / values.length;
      return Math.sqrt(values.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / values.length);
    }
    function connectionType() {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!c) return 'type N/A';
      if (c.type && c.type !== 'unknown') return c.type;
      if (c.effectiveType) return c.effectiveType.toUpperCase() + ' est.';
      return 'type N/A';
    }
    function measureNetwork() {
      var t0 = performance.now();
      fetch('/api/ping?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) throw new Error('ping failed');
          state.latency = performance.now() - t0;
          state.latencyAt = performance.now();
          recordSample();
        })
        .catch(function () {
          state.latency = null; state.netErrors++; recordSample();
        });
      var t1 = performance.now();
      fetch('/api/speedtest?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (buf) {
          if (!buf) return;
          var secs = (performance.now() - t1) / 1000;
          if (secs > 0) state.testDown = (buf.byteLength * 8) / secs / 1000000;
        })
        .catch(function () { state.netErrors++; });
    }
    function recordSample() {
      var now = performance.now();
      state.sample.push({ t: now, latency: state.latency, down: state.testDown,
        throughput: streamDownload(), buffer: bufferHealth() });
      state.sample = state.sample.filter(function (s) { return now - s.t < 120000; }).slice(-24);
    }
    /* Four states from several independent signals, smoothed with hysteresis so
       one stall or one slow sample cannot flip the result. */
    function connectionScore() {
      if (navigator.onLine === false) return { idx: 3, reason: 'offline' };
      var s = state.sample;
      if (!s.length) return { idx: 1, reason: 'starting' };
      var lats = s.map(function (x) { return x.latency; }).filter(function (x) { return !na(x); });
      var downs = s.map(function (x) { return x.down; }).filter(function (x) { return !na(x); });
      var thrus = s.map(function (x) { return x.throughput; }).filter(function (x) { return !na(x); });
      var avg = function (a) { return a.length ? a.reduce(function (p, c) { return p + c; }, 0) / a.length : null; };
      var lat = avg(lats), down = avg(downs), thru = avg(thrus);
      var jitter = spread(lats), downVar = spread(downs);
      var score = 0, weight = 0;
      function add(value, w) { if (value !== null) { score += value * w; weight += w; } }
      if (!na(lat)) {
        var l = lat < 60 ? 1 : lat < 120 ? 0.75 : lat < 250 ? 0.45 : 0.15;
        if (jitter > 150) l -= 0.25; else if (jitter > 60) l -= 0.1;
        add(Math.max(0, l), 3);
      }
      var rate = !na(down) ? down : thru;
      if (!na(rate)) {
        var d = rate < 2 ? 0.1 : rate < 5 ? 0.4 : rate < 15 ? 0.7 : 1;
        if (downVar > Math.max(8, rate * 0.6)) d -= 0.2;
        add(Math.max(0, d), 2);
      }
      if (currentStreamSrc) {
        var bh = bufferHealth();
        if (!na(bh)) add(bh > 8 ? 1 : bh > 4 ? 0.75 : bh > 2 ? 0.45 : 0.1, 2);
        var recentStalls = recent(state.stalls, 60000);
        var stallSecs = recentStalls.reduce(function (a, b) { return a + b.ms; }, 0) / 1000;
        var stallPenalty = recentStalls.length >= 3 || stallSecs > 5 ? 0.7 :
          recentStalls.length >= 2 || stallSecs > 2 ? 0.35 : recentStalls.length === 1 ? 0.1 : 0;
        add(1 - stallPenalty, 1.5);
      }
      var netErr = recent(state.netErrorsArr || [], 60000).length + state.streamErrors;
      add(Math.max(0, 1 - netErr * 0.3), 1.5);
      var raw = weight ? score / weight : 0.6;
      state.smoothed = state.smoothed === null ? raw : state.smoothed * 0.75 + raw * 0.25;
      var candidate = state.smoothed >= 0.82 ? 0 : state.smoothed >= 0.62 ? 1 : state.smoothed >= 0.38 ? 2 : 3;
      /* Improvements apply at once; a worse state must persist for ~2 s so a
         single stall or one slow sample cannot flip the indicator. */
      if (candidate <= state.statusIdx) {
        state.statusIdx = candidate; state.pending = candidate; state.confirm = 0;
      } else if (candidate === state.pending) {
        state.confirm = (state.confirm || 0) + 1;
        if (state.confirm >= 4) { state.statusIdx = candidate; state.confirm = 0; }
      } else {
        state.pending = candidate; state.confirm = 1;
      }
      return { idx: state.statusIdx, reason: 'scored' };
    }

    function paint() {
      if (panel.classList.contains('hidden')) return;
      var throughput = streamDownload();
      put('statThroughput', na(throughput) ? 'N/A' : throughput.toFixed(1) + ' Mbps · measured');
      put('statDownload', na(state.testDown) ? 'N/A' : state.testDown.toFixed(1) + ' Mbps · local test');
      put('statLatency', na(state.latency) ? 'N/A' : Math.round(state.latency) + ' ms · measured',
        na(state.latency) ? -1 : state.latency < 60 ? 0 : state.latency < 120 ? 1 : state.latency < 250 ? 2 : 3);
      var conn = connectionScore();
      var names = ['Excellent', 'Good', 'Fair', 'Poor'];
      put('statConnection', names[conn.idx] + ' · ' + connectionType(), conn.idx);
      var bh = bufferHealth();
      put('statBuffer', na(bh) ? 'N/A' : bh.toFixed(1) + ' s',
        na(bh) ? -1 : bh > 8 ? 0 : bh > 4 ? 1 : bh > 2 ? 2 : 3);
      var lvl = level();
      var h = v.videoHeight || 0;
      put('statResolution', h ? h + 'p (' + v.videoWidth + '×' + h + ')' : 'N/A');
      if (hls && hls.levels && hls.levels.length) {
        var hs = hls.levels.map(function (l) { return l.height; }).filter(function (x) { return !!x; });
        put('statQualities', hs.length ? hs.map(function (x) { return x + 'p'; }).join(' · ') : 'N/A');
      } else put('statQualities', 'N/A');
      put('statBitrate', lvl && lvl.bitrate ? (lvl.bitrate / 1000000).toFixed(2) + ' Mbps' : 'N/A');
      var pq = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
      put('statDropped', pq ? String(pq.droppedVideoFrames) : 'N/A',
        pq ? (pq.droppedVideoFrames < 10 ? 0 : pq.droppedVideoFrames < 60 ? 1 : 3) : -1);
      var stalls = recent(state.stalls, 120000);
      var stallSecs = stalls.reduce(function (a, b) { return a + b.ms; }, 0) / 1000;
      put('statStalls', stalls.length + ' (' + stallSecs.toFixed(1) + ' s)',
        stalls.length === 0 ? 0 : stalls.length < 2 && stallSecs < 2 ? 1 : stalls.length < 4 ? 2 : 3);
      put('statSpeed', Number(v.playbackRate || 1).toFixed(2).replace(/\.00$/, '.0') + '×');
      put('statFps', na(state.fpsValue) ? 'N/A' : Math.round(state.fpsValue) + ' fps');
      var errors = recent(state.netErrorsArr || [], 120000).length + state.streamErrors;
      put('statErrors', errors ? String(errors) : '0', errors === 0 ? 0 : errors < 3 ? 1 : 3);
      var note = els.statNote;
      if (note) note.textContent = 'Download: local link test (not internet speed). Throughput/latency/FPS measured. Quality, type and status partly estimated · N/A when unavailable.';
    }
    function updateFps() {
      var now = performance.now();
      var pq = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
      if (!pq) return;
      var frames = pq.totalVideoFrames;
      if (state.fpsTime && frames >= state.fpsFrames && v.paused === false) {
        var secs = (now - state.fpsTime) / 1000;
        if (secs > 0) state.fpsValue = (frames - state.fpsFrames) / secs;
      }
      state.fpsFrames = frames; state.fpsTime = now;
    }
    function start() {
      if (state.timer) return;
      state.netErrorsArr = []; state.streamErrors = 0; state.smoothed = null;
      state.statusIdx = 1; state.pending = 1; state.confirm = 0;
      state.fpsFrames = 0; state.fpsTime = 0; state.fpsValue = null;
      measureNetwork(); recordSample(); paint();
      state.timer = setInterval(function () { updateFps(); paint(); }, 500);
      state.netTimer = setInterval(function () { measureNetwork(); recordSample(); }, 15000);
    }
    function stop() {
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      if (state.netTimer) { clearInterval(state.netTimer); state.netTimer = null; }
    }
    v.addEventListener('waiting', function () {
      state.waitStart = performance.now();
    });
    ['playing', 'canplay', 'seeked'].forEach(function (evt) {
      v.addEventListener(evt, function () {
        if (state.waitStart) {
          var ms = performance.now() - state.waitStart;
          if (ms > 150) state.stalls.push({ t: performance.now(), ms: ms });
          state.waitStart = 0;
        }
      });
    });
    window.addEventListener('online', function () { measureNetwork(); paint(); });
    window.addEventListener('offline', paint);
    btn.addEventListener('click', function () {
      var open = panel.classList.contains('hidden');
      toggleMenu('statsPanel');
      if (open) start(); else stop();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeMenus(); stop(); });
    window.__aetherStatsFrag = function (bytes, ms) {
      if (bytes > 0 && ms > 0) state.frags.push({ bytes: bytes, ms: ms, t: performance.now() });
    };
    window.__aetherStatsError = function () { state.streamErrors++; };
    window.__aetherStatsNetError = function () {
      if (!state.netErrorsArr) state.netErrorsArr = [];
      state.netErrorsArr.push({ t: performance.now() });
    };
    window.__aetherStatsStop = stop;
    if (window.__aetherStatsErrorHook) window.__aetherStatsErrorHook(window.__aetherStatsError);
  })();

  /* ---- Create clip panel ---- */
  var clipPanel = document.getElementById('clipPanel');
  var clipTrack = document.getElementById('clipTrack');
  var clipSelection = document.getElementById('clipSelection');
  var clipStartHandle = document.getElementById('clipHandleStart');
  var clipEndHandle = document.getElementById('clipHandleEnd');
  var clipStart = 0, clipEnd = 15, clipDuration = 0, clipWindowStart = 0, clipWindowEnd = 90;

  function fmtClip(sec) {
    sec = Math.max(0, Number(sec) || 0);
    var h = Math.floor(sec / 3600), mi = Math.floor((sec % 3600) / 60);
    var s = Math.floor(sec % 60), tenth = Math.floor((sec % 1) * 10);
    return (h ? h + ':' + ('0' + mi).slice(-2) : String(mi)) + ':' + ('0' + s).slice(-2) + '.' + tenth;
  }
  function clipWindow() { return Math.max(1, clipWindowEnd - clipWindowStart); }
  function renderClip() {
    if (!clipTrack) return;
    var span = clipWindow();
    var a = ((clipStart - clipWindowStart) / span) * 100, b = ((clipEnd - clipWindowStart) / span) * 100;
    clipSelection.style.left = a + '%';
    clipSelection.style.width = (b - a) + '%';
    clipStartHandle.style.left = a + '%';
    clipEndHandle.style.left = b + '%';
    document.getElementById('clipStartTime').textContent = fmtClip(clipWindowStart);
    document.getElementById('clipEndTime').textContent = fmtClip(clipWindowEnd);
    document.getElementById('clipRange').textContent = fmtClip(clipStart) + ' - ' + fmtClip(clipEnd) + ' · ' + (clipEnd - clipStart).toFixed(1) + 's';
  }
  function clipTimeAt(e) {
    if (!clipTrack) return 0;
    var r = clipTrack.getBoundingClientRect();
    return r.width ? clipWindowStart + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * clipWindow() : clipWindowStart;
  }
  function initClip() {
    clipDuration = v.duration || 0;
    if (!clipDuration || !isFinite(clipDuration)) clipDuration = 60;
    var center = Math.max(0, Math.min(v.currentTime || 0, clipDuration));
    clipWindowStart = Math.max(0, center - 45);
    clipWindowEnd = Math.min(clipDuration, clipWindowStart + 90);
    clipWindowStart = Math.max(0, clipWindowEnd - 90);
    clipStart = Math.max(clipWindowStart, center - 7.5);
    clipEnd = Math.min(clipWindowEnd, clipStart + 15);
    if (clipEnd - clipStart < 5) { clipEnd = Math.min(clipWindowEnd, clipStart + 5); clipStart = Math.max(clipWindowStart, clipEnd - 5); }
    renderClip();
  }
  function toggleClip() {
    if (!clipPanel) return;
    var open = clipPanel.classList.contains('hidden');
    closeMenus();
    clearTimeout(hideTimer);
    if (controls) controls.classList.remove('opacity-0');
    if (open) {
      initClip();
      clipPanel.classList.remove('hidden');
      document.getElementById('clipStatus').textContent = '';
      menuOpen = true;
    }
  }
  function bindClipHandle(handle, which) {
    if (!handle) return;
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (handle.setPointerCapture) handle.setPointerCapture(e.pointerId);
      handle.onpointermove = function (ev) {
        if (!(ev.buttons & 1)) return;
        var t = clipTimeAt(ev);
        if (which === 'start') clipStart = Math.max(Math.max(clipWindowStart, clipEnd - 30), Math.min(t, clipEnd - 5));
        else clipEnd = Math.min(Math.min(clipWindowEnd, clipStart + 30), Math.max(t, clipStart + 5));
        renderClip();
      };
    });
    handle.addEventListener('pointerup', function () { handle.onpointermove = null; });
  }
  bindClipHandle(clipStartHandle, 'start');
  bindClipHandle(clipEndHandle, 'end');
  var clipBtn = document.getElementById('clipBtn');
  if (clipBtn) clipBtn.addEventListener('click', toggleClip);
  var clipCloseBtn = document.getElementById('clipCloseBtn');
  if (clipCloseBtn) clipCloseBtn.addEventListener('click', function () { closeMenus(); });
  var clipCreateBtn = document.getElementById('clipCreateBtn');
  if (clipCreateBtn) clipCreateBtn.addEventListener('click', async function () {
    var status = document.getElementById('clipStatus');
    if (!currentStreamSrc) { status.textContent = 'No stream is loaded.'; return; }
    var subUrl = '';
    if (document.getElementById('clipSubs').checked && selectedTrack !== 'off') {
      var track = subtitleList().filter(function (t) { return t.key === selectedTrack; })[0];
      var sub = track && track.kind === 'external' ? externalSubs[track.index] : null;
      if (sub && sub.rawUrl) subUrl = sub.rawUrl;
    }
    status.textContent = 'Creating clip…';
    clipCreateBtn.disabled = true;
    var title = ((playerTitle && playerTitle.textContent) || 'clip').trim();
    var q = new URLSearchParams({
      url: currentStreamSrc,
      start: clipStart.toFixed(3),
      duration: (clipEnd - clipStart).toFixed(3),
      title: title
    });
    if (subUrl) q.set('subs', subUrl);
    var suggested = (title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || 'clip') + '-clip.mp4';
    var pickerPromise = null, pickerCancelled = false;
    if (window.showSaveFilePicker) {
      pickerPromise = window.showSaveFilePicker({
        suggestedName: suggested,
        types: [{ description: 'MP4 video', accept: { 'video/mp4': ['.mp4'] } }]
      }).catch(function (err) { pickerCancelled = true; return null; });
    }
    try {
      var results = await Promise.all([
        fetch('/api/clip?' + q.toString()).then(function (r) { return r.json(); }),
        pickerPromise || Promise.resolve(null)
      ]);
      var d = results[0], handle = results[1];
      clipCreateBtn.disabled = false;
      if (!d.success) { status.textContent = 'Could not create clip: ' + (d.error || 'unknown error'); return; }
      if (handle) {
        status.textContent = 'Saving clip…';
        var blob = await (await fetch(d.url)).blob();
        var writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        status.textContent = 'Clip saved to your chosen location';
        return;
      }
      if (pickerCancelled) { status.textContent = 'Save cancelled'; return; }
      status.textContent = 'Clip ready';
      var link = document.createElement('a');
      link.href = d.url;
      link.download = (d.url || '').split('/').pop() || suggested;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      clipCreateBtn.disabled = false;
      status.textContent = 'Could not create clip: ' + err.message;
    }
  });

  v.addEventListener('timeupdate', sync);
  v.addEventListener('loadedmetadata', sync);
  v.addEventListener('play', sync);
  v.addEventListener('pause', sync);
  v.addEventListener('ended', function () {
    setStreamStatus('Playback finished.');
    sync();
    if (currentTitle && episodeData) scheduleUpNext();
  });
  v.addEventListener('waiting', function () { setStreamStatus('Buffering…', true); });
  v.addEventListener('playing', function () { setStreamStatus('Now playing'); });
  v.addEventListener('enterpictureinpicture', function () { icon(pipBtn, 'picture_in_picture'); });
  v.addEventListener('leavepictureinpicture', function () {
    icon(pipBtn, 'picture_in_picture_alt');
    if (streamReady) setStreamStatus('Now playing');
  });
  if (playBtn) playBtn.addEventListener('click', function () { v.paused ? v.play().catch(function () {}) : v.pause(); });
  if (bigPlay) bigPlay.addEventListener('click', function () { v.play().catch(function () {}); });
  if (chassis) chassis.addEventListener('click', function (e) {
    if (!currentStreamSrc) return;
    if (e.target.closest('button, input, select, a, #playerControls, #subtitleMenu, #qualityMenu, #settingsMenu, #statsPanel, #bigPlayBtn')) return;
    if (v.paused) v.play().catch(function () {});
    else v.pause();
  });
  if (seek) seek.addEventListener('input', function () { if (v.duration) v.currentTime = (Number(seek.value) / 1000) * v.duration; });
  if (muteBtn) muteBtn.addEventListener('click', function () { v.muted = !v.muted; icon(muteBtn, v.muted ? 'volume_off' : 'volume_up'); });
  if (volume) volume.addEventListener('input', function () { v.volume = Number(volume.value) / 100; v.muted = false; icon(muteBtn, 'volume_up'); });
  if (fsBtn) fsBtn.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (chassis && chassis.requestFullscreen) chassis.requestFullscreen().catch(function () {});
  });
  [document.getElementById('theaterBtn'), document.getElementById('theaterBtnTop')].forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (!chassis) return;
      var on = chassis.classList.toggle('theater');
      document.body.classList.toggle('theater-open', on);
    });
  });

  if (ccBtn) ccBtn.addEventListener('click', function () { renderSubtitleMenu(); toggleMenu('subtitleMenu'); });
  if (qualityBtn) qualityBtn.addEventListener('click', function () { renderQualityMenu(); toggleMenu('qualityMenu'); });
  if (settingsBtn) settingsBtn.addEventListener('click', function () { settingsView = 'main'; renderSettingsMenu(); toggleMenu('settingsMenu'); });
  if (pipBtn) pipBtn.addEventListener('click', function () {
    if (!document.pictureInPictureEnabled || !v.requestPictureInPicture) {
      setStreamStatus('Picture-in-picture is not available in this browser.');
      return;
    }
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(function () {});
    } else if (!v.videoWidth) {
      setStreamStatus('Start a video before using picture-in-picture.');
    } else {
      v.requestPictureInPicture().then(function () { setStreamStatus('Picture-in-picture on'); })
        .catch(function () { setStreamStatus('Picture-in-picture could not start.'); });
    }
  });
  if (castBtn) castBtn.addEventListener('click', function () {
    if (!castReady || !window.cast || !window.cast.framework) {
      setStreamStatus('Casting is not available in this browser.');
      return;
    }
    if (!currentStreamSrc) { setStreamStatus('Start a stream before casting.'); return; }
    var ctx = window.cast.framework.CastContext.getInstance();
    var session = ctx.getCurrentSession();
    function load(s) {
      try {
        var media = new window.chrome.cast.media.MediaInfo(currentStreamSrc, 'application/x-mpegURL');
        media.metadata = new window.chrome.cast.media.GenericMediaMetadata();
        media.metadata.title = (currentTitle && (currentTitle.alias || currentTitle.title)) || 'Now playing';
        var request = new window.chrome.cast.media.LoadRequest(media);
        s.loadMedia(request).then(function () {
          icon(castBtn, 'cast_connected');
          setStreamStatus('Casting to ' + s.getDevice().friendlyName);
        }).catch(function () { setStreamStatus('Could not start casting.'); });
      } catch (e) { setStreamStatus('Could not start casting.'); }
    }
    if (session) load(session);
    else {
      var timeout = new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error('no device')); }, 8000);
      });
      Promise.race([ctx.requestSession(), timeout]).then(load)
        .catch(function () { setStreamStatus('No cast device found on this network.'); });
    }
  });
  if (fileInput) fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '').replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
      if (!/^WEBVTT/i.test(text)) {
        text = 'WEBVTT\n\n' + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
      }
      if (localSubUrl) { try { URL.revokeObjectURL(localSubUrl); } catch (e) {} }
      localSubUrl = URL.createObjectURL(new Blob([text], { type: 'text/vtt' }));
      externalSubs.unshift({ label: f.name.replace(/\.(vtt|srt)$/i, ''), lang: '', url: localSubUrl });
      addExternalTracks();
      applySubtitle('ext:0');
      setStreamStatus('Subtitle loaded: ' + f.name);
    };
    reader.readAsText(f);
    fileInput.value = '';
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#ccBtn')) { return; }
    if (e.target.closest('#qualityBtn')) { return; }
    if (e.target.closest('#settingsBtn')) { return; }
    if (e.target.closest('#clipBtn')) { return; }
    if (e.target.closest('#statsBtn')) { return; }
    if (e.target.closest('#statsPanel')) { return; }
    if (e.target.closest('#clipPanel')) { return; }
    var setItem = e.target.closest('#settingsMenu [data-settings]');
    if (setItem) {
      var act = setItem.getAttribute('data-settings');
      var val = setItem.getAttribute('data-value');
      if (act === 'back') { settingsView = 'main'; renderSettingsMenu(); return; }
      if (act === 'quality') { renderQualityMenu(); toggleMenu('qualityMenu'); return; }
      if (act === 'server') { retryStream(); closeMenus(); return; }
      if (act === 'subtitles') { renderSubtitleMenu(); toggleMenu('subtitleMenu'); return; }
      if (act === 'toggle-subs') {
        if (selectedSubKeys().length) applySubtitle('off');
        else {
          var list = subtitleList();
          if (list.length) {
            selectedTrack = list[0].key;
            secondaryTrack = (dualSubs && list[1]) ? list[1].key : 'off';
            activateSubtitleTracks();
          } else { renderSubtitleMenu(); toggleMenu('subtitleMenu'); setStreamStatus('No subtitles found — load a subtitle file.'); }
        }
        return;
      }
      if (act === 'playback' || act === 'subtitle' || act === 'watchparty') {
        settingsView = act; renderSettingsMenu(); return;
      }
      if (act === 'speed') {
        v.playbackRate = Number(val);
        settingsView = 'playback'; renderSettingsMenu(); return;
      }
      if (act === 'cue-size') { cuePrefs.size = Number(val); applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      if (act === 'cue-bg') { cuePrefs.bg = val; applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      if (act === 'cue-offset') { cuePrefs.offset = Number(val); applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      return;
    }
    var dualToggle = e.target.closest('#subtitleMenu [data-dual-toggle]');
    if (dualToggle) {
      dualSubs = !dualSubs;
      if (!dualSubs) secondaryTrack = 'off';
      renderSubtitleMenu();
      if (dualSubs) setStreamStatus('Dual Subs on — pick two subtitle tracks.');
      else activateSubtitleTracks();
      return;
    }
    var subItem = e.target.closest('#subtitleMenu [data-track]');
    if (subItem) {
      var subKey = subItem.getAttribute('data-track');
      if (dualSubs && subKey !== 'upload') {
        selectSubtitle(subKey);
      } else {
        applySubtitle(subKey);
        closeMenus();
      }
      return;
    }
    var qualityItem = e.target.closest('#qualityMenu [data-level]');
    if (qualityItem) {
      var level = Number(qualityItem.getAttribute('data-level'));
      manualQuality = level >= 0;
      if (hls) { try { hls.currentLevel = level; } catch (err) {} }
      updateQualityLabel();
      renderQualityMenu();
      refreshSettings();
      closeMenus();
      return;
    }
    if (!e.target.closest('#subtitleMenu') && !e.target.closest('#qualityMenu') && !e.target.closest('#settingsMenu') && !e.target.closest('#statsPanel')) closeMenus();
  });

  document.addEventListener('keydown', function (e) {
    if (document.body.classList.contains('theater-open') && e.key === 'Escape') {
      if (chassis) chassis.classList.remove('theater');
      document.body.classList.remove('theater-open');
      return;
    }
    var tag = ((e.target && e.target.tagName) || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === ' ') { e.preventDefault(); v.paused ? v.play().catch(function () {}) : v.pause(); }
    else if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration || 0, v.currentTime + 10);
    else if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 10);
    else if (e.key.toLowerCase() === 'm') { v.muted = !v.muted; icon(muteBtn, v.muted ? 'volume_off' : 'volume_up'); }
  });
  if (chassis && controls) chassis.addEventListener('mousemove', function () {
    controls.classList.remove('opacity-0');
    clearTimeout(hideTimer);
    if (!v.paused && !menuOpen) hideTimer = setTimeout(function () { controls.classList.add('opacity-0'); }, 2500);
  });
  renderSubtitleMenu();
  renderQualityMenu();
  sync();
})();

document.addEventListener('click', function (e) {
  var epBtn = e.target.closest('.episode-item');
  if (epBtn) {
    var s = epBtn.getAttribute('data-s');
    var ep = epBtn.getAttribute('data-e');
    if (currentTitle) playTitle(currentTitle, s, ep);
    else highlightEpisode(s, ep);
    return;
  }
  var genreBtn = e.target.closest('.genre-chip');
  if (genreBtn) {
    location.href = 'genre.html?genre=' + encodeURIComponent(genreBtn.getAttribute('data-genre'));
    return;
  }
  var filterBtn = e.target.closest('.imdb-filter');
  if (filterBtn) {
    document.querySelectorAll('.imdb-filter').forEach(function (b) {
      b.className = 'imdb-filter px-4 py-2 rounded-full font-label-md text-label-md transition-colors ' +
        (b === filterBtn ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-high text-on-surface hover:text-secondary');
    });
    imdbFilter = filterBtn.getAttribute('data-filter');
    runSearch();
    return;
  }
  var card = e.target.closest('.imdb-card');
  if (card) {
    var key = card.getAttribute('data-key');
    if (key.indexOf('bm:') === 0) {
      var bm = getBookmarks().filter(function (x) { return x.id === key.slice(3); })[0];
      if (bm && bm.data) selectTitle(bm.data, bm.ep && bm.ep.s, bm.ep && bm.ep.e);
    } else if (key.indexOf('live:') === 0) {
      var name = decodeURIComponent(key.slice(5));
      var found = liveResults.filter(function (x) { return x.title === name; })[0];
      if (found) selectTitle(found);
    } else {
      selectTitle(ALL[Number(key)]);
    }
  }
});

function runHeaderSearch() {
  if (!input || !headerInput) return;
  hideDropdowns();
  input.value = headerInput.value;
  clearTimeout(searchTimer);
  runSearch();
  var consoleEl = document.getElementById('imdbSearch');
  if (consoleEl && consoleEl.scrollIntoView) consoleEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
if (headerInput) {
  headerInput.addEventListener('focus', function () { activeSearchInput = 'header'; });
  headerInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!dropdownItems.length) return;
      e.preventDefault();
      var dir = e.key === 'ArrowDown' ? 1 : -1;
      dropdownIndex = (dropdownIndex + dir + dropdownItems.length) % dropdownItems.length;
      paintDropdown();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (dropdownIndex >= 0 && dropdownItems[dropdownIndex]) {
        var t = dropdownItems[dropdownIndex];
        hideDropdowns();
        selectTitle(t);
      } else {
        hideDropdowns();
        runHeaderSearch();
        headerInput.blur();
      }
    } else if (e.key === 'Escape') {
      hideDropdowns();
    }
  });
  headerInput.addEventListener('input', function () {
    if (input) { input.value = headerInput.value; input.dispatchEvent(new Event('input', { bubbles: true })); }
    activeSearchInput = 'header';
    syncSearchClearButtons();
    if ((headerInput.value || '').trim()) showDropdownLoading();
    else hideDropdowns();
  });
}
if (headerSearchBtn) headerSearchBtn.addEventListener('click', runHeaderSearch);
if (headerClearBtn) headerClearBtn.addEventListener('click', function () { clearSearchFrom('header'); });
if (mobileClearBtn) mobileClearBtn.addEventListener('click', function () { clearSearchFrom('mobile'); });
if (mobileInput) {
  mobileInput.addEventListener('focus', function () { activeSearchInput = 'mobile'; });
  mobileInput.addEventListener('input', function () {
    activeSearchInput = 'mobile';
    syncSearchClearButtons();
    if ((mobileInput.value || '').trim()) showDropdownLoading();
    else hideDropdowns();
  });
  mobileInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!dropdownItems.length) return;
      e.preventDefault();
      var dir = e.key === 'ArrowDown' ? 1 : -1;
      dropdownIndex = (dropdownIndex + dir + dropdownItems.length) % dropdownItems.length;
      paintDropdown();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (dropdownIndex >= 0 && dropdownItems[dropdownIndex]) {
        var t = dropdownItems[dropdownIndex];
        hideDropdowns();
        closeMobileNav();
        selectTitle(t);
        mobileInput.blur();
      } else {
        hideDropdowns();
        closeMobileNav();
        if (headerSearchBtn) headerSearchBtn.click();
        mobileInput.blur();
      }
    } else if (e.key === 'Escape') {
      hideDropdowns();
    }
  });
}
document.addEventListener('click', function (e) {
  var row = e.target.closest('[data-dd]');
  if (row) {
    var item = dropdownItems[Number(row.getAttribute('data-dd'))];
    if (item) {
      var fromMobile = activeSearchInput === 'mobile';
      hideDropdowns();
      if (fromMobile) closeMobileNav();
      selectTitle(item);
    }
    return;
  }
  if (!e.target.closest('#headerSearchDropdown') && !e.target.closest('#mobileSearchDropdown') &&
      !e.target.closest('#headerSearchInput') && !e.target.closest('#mobileSearchInput')) {
    hideDropdowns();
  }
});
syncSearchClearButtons();

if (input) {
  input.addEventListener('focus', function () { activeSearchInput = 'panel'; hideDropdowns(); });
  input.addEventListener('input', function () {
    if (document.activeElement === input) { activeSearchInput = 'panel'; hideDropdowns(); }
    if (headerInput) headerInput.value = input.value;
    if (mobileInput) mobileInput.value = input.value;
    syncSearchClearButtons();
    clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 120);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); clearTimeout(searchTimer); runSearch(); input.blur(); }
    else if (e.key === 'Escape') { input.value = ''; hideDropdowns(); syncSearchClearButtons(); runSearch(); }
  });
}
if (searchBtn) searchBtn.addEventListener('click', function () {
  clearTimeout(searchTimer);
  runSearch();
  if (input) input.focus();
});
if (clearBtn) clearBtn.addEventListener('click', function () { input.value = ''; hideDropdowns(); syncSearchClearButtons(); runSearch(); input.focus(); });

if (statusEl) statusEl.textContent = defaultStatus();
if (PAGE === 'genre') movieGenre = new URLSearchParams(location.search).get('genre') || 'All';
if (PAGE === 'home' || PAGE === 'genre') renderGenreChips();
renderGrids();
renderBookmarkButton();

fetch('/api/health')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (d) {
    if (d && d.source === 'imdbinfo') {
      apiLive = true;
      if (statusEl) statusEl.textContent = defaultStatus();
    }
  })
  .catch(function () { /* opened as a local file — embedded catalog remains available */ });
