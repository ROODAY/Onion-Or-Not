Onion or Not?
=====

Just a little game I made when I was bored one Sunday morning.

A random headline from either /r/TheOnion or /r/NotTheOnion will be shown, you have to guess where it's from.

Headlines come from a fixed list in `js/headlines.js`, since Reddit removed `/random` and logged-out `.json` access. The data is from [lukefeilberg/onion](https://github.com/lukefeilberg/onion). To rebuild it, download `OnionOrNot.csv` from there and run:

    node tools/build-headlines.js path/to/OnionOrNot.csv

There is no build step for the page itself. Fonts are League Gothic and Libre Franklin, both under the SIL Open Font License.
