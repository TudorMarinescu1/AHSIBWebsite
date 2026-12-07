const classes = [
  { year: 2026, schools: [
    ["Michigan - Ann Harbor", 2, "umich.edu"], ["UCLA", 1, "ucla.edu"], ["Georgetown", 1, "georgetown.edu"], ["Northwestern", 1, "northwestern.edu"], ["Oregon State", 1, "oregonstate.edu"], ["Northeastern", 2, "northeastern.edu"], ["Berkeley", 1, "berkeley.edu"], ["UCSC", 1, "ucsc.edu"], ["Boulder University", 1, "colorado.edu"], ["Bangor University", 1, "bangor.ac.uk"], ["CSUN", 1, "csun.edu"]
  ]},
  { year: 2025, schools: [
    ["UCLA", 4, "ucla.edu"], ["UCSB", 1, "ucsb.edu"], ["UCSD", 1, "ucsd.edu"], ["UCIrvine", 1, "uci.edu"], ["SLO", 1, "calpoly.edu"], ["SJSU", 1, "sjsu.edu"], ["UC Berkeley", 1, "berkeley.edu"], ["University of Wisconsin", 1, "wisc.edu"], ["University of Georgia", 1, "uga.edu"], ["University of Indiana", 1, "iu.edu"], ["Viterbo Conservatory", 1, "viterbo.edu"], ["University of Michigan (state)", 1, "msu.edu"], ["Washington State University", 1, "wsu.edu"], ["Barnard College", 1, "barnard.edu"], ["SBCC", 1, "sbcc.edu"], ["Moorpark", 1, "moorparkcollege.edu"]
  ]},
  { year: 2024, schools: [
    ["Cornell", 1, "cornell.edu"], ["Princeton", 1, "princeton.edu"], ["Pepperdine", 1, "pepperdine.edu"], ["UC Berkeley", 1, "berkeley.edu"], ["UC San Diego", 1, "ucsd.edu"], ["UCLA", 1, "ucla.edu"], ["UCSB", 1, "ucsb.edu"], ["University of Montana", 1, "umt.edu"], ["University of Wisconsin", 1, "wisc.edu"], ["USC", 1, "usc.edu"], ["Moorpark College", 1, "moorparkcollege.edu"]
  ]},
  { year: 2023, schools: [
    ["Cornell", 1, "cornell.edu"], ["Tulane", 1, "tulane.edu"], ["UC Berkeley", 2, "berkeley.edu"], ["UC Santa Cruz", 1, "ucsc.edu"], ["UCLA", 3, "ucla.edu"], ["University of Illinois", 1, "illinois.edu"], ["University of St. Andrews", 1, "st-andrews.ac.uk"], ["University of Virginia", 1, "virginia.edu"], ["Whitman College", 1, "whitman.edu"], ["Fashion Institute of Design & Merchandising", 1, "fidm.edu"]
  ]},
  { year: 2022, schools: [
    ["Boston University", 1, "bu.edu"], ["CSU Channel Islands", 1, "csuci.edu"], ["Duke University", 1, "duke.edu"], ["New York University", 1, "nyu.edu"], ["San Diego State University", 1, "sdsu.edu"], ["University of Colorado Boulder", 1, "colorado.edu"], ["UC San Diego", 1, "ucsd.edu"], ["UCLA", 3, "ucla.edu"], ["UC Berkeley", 2, "berkeley.edu"], ["University of Michigan", 1, "umich.edu"], ["University of Wisconsin", 1, "wisc.edu"], ["Chandler Gilbert Community College", 1, "cgc.edu"]
  ]},
  { year: 2021, schools: [
    ["American University", 1, "american.edu"], ["Cal State Channel Islands", 1, "csuci.edu"], ["Cornell University", 1, "cornell.edu"], ["Duke University", 1, "duke.edu"], ["Loyola Marymount University", 1, "lmu.edu"], ["San Diego State University", 1, "sdsu.edu"], ["UC Davis", 3, "ucdavis.edu"], ["UC Irvine", 1, "uci.edu"], ["UC Merced", 1, "ucmerced.edu"], ["UC Santa Cruz", 1, "ucsc.edu"], ["University of Georgia", 1, "uga.edu"]
  ]},
  { year: 2020, schools: [
    ["Cal Poly SLO", 2, "calpoly.edu"], ["Cal State Sacramento", 1, "csus.edu"], ["Concordia University - Montréal", 1, "concordia.ca"], ["Lewis & Clarke College", 1, "lclark.edu"], ["Moorpark College", 1, "moorparkcollege.edu"], ["Pierce College", 1, "piercecollege.edu"], ["Purdue University", 1, "purdue.edu"], ["San Francisco State", 1, "sfsu.edu"], ["Santa Monica College", 1, "smc.edu"], ["SUNY Fashion Institute of Technology", 1, "fitnyc.edu"], ["University of Michigan", 1, "umich.edu"], ["UC Davis", 1, "ucdavis.edu"], ["UCLA", 1, "ucla.edu"], ["UC San Diego", 1, "ucsd.edu"], ["UC Santa Barbara", 1, "ucsb.edu"], ["UC Santa Cruz", 1, "ucsc.edu"], ["University of Denver", 1, "du.edu"], ["University of San Francisco", 1, "usfca.edu"], ["University of Wisconsin - Madison", 1, "wisc.edu"], ["USC", 1, "usc.edu"]
  ]},
  { year: 2019, schools: [
    ["Cal Poly SLO", 3, "calpoly.edu"], ["Georgetown University", 1, "georgetown.edu"], ["Lehigh University", 1, "lehigh.edu"], ["Loyola Marymount University", 1, "lmu.edu"], ["Northeastern University", 1, "northeastern.edu"], ["Pratt Institute", 1, "pratt.edu"], ["UC Berkeley", 1, "berkeley.edu"], ["UC Davis", 1, "ucdavis.edu"], ["UC Irvine", 1, "uci.edu"], ["UCLA", 1, "ucla.edu"], ["UC Riverside", 1, "ucr.edu"], ["UC Santa Barbara", 1, "ucsb.edu"], ["UC Santa Cruz", 1, "ucsc.edu"], ["University of New Hampshire", 1, "unh.edu"], ["University of St. Andrews", 1, "st-andrews.ac.uk"], ["University of Wisconsin - Madison", 1, "wisc.edu"], ["USC", 2, "usc.edu"], ["Utah State University", 1, "usu.edu"], ["Washington University in St. Louis", 1, "wustl.edu"]
  ]},
  { year: 2018, schools: [
    ["Abeline Christian University", 1, "acu.edu"], ["Boston University", 1, "bu.edu"], ["BYU", 1, "byu.edu"], ["Cal Poly SLO", 1, "calpoly.edu"], ["Cal State Fullerton", 1, "fullerton.edu"], ["Cornell", 1, "cornell.edu"], ["Complutense University of Madrid", 1, "ucm.es"], ["Cal State Northridge", 1, "csun.edu"], ["Florida State University", 1, "fsu.edu"], ["Illinois Wesleyan University", 1, "iwu.edu"], ["Lehigh University", 1, "lehigh.edu"], ["OTIS College of Art & Design", 1, "otis.edu"], ["Pepperdine", 1, "pepperdine.edu"], ["Southern Methodist University", 1, "smu.edu"], ["UC Davis", 1, "ucdavis.edu"], ["UC Santa Barbara", 1, "ucsb.edu"], ["UC Santa Cruz", 1, "ucsc.edu"], ["University of Colorado at Boulder", 1, "colorado.edu"], ["University of Colorado at Denver", 1, "ucdenver.edu"], ["University of Michigan", 3, "umich.edu"], ["University of New Haven", 1, "newhaven.edu"], ["University of North Carolina School of the Arts", 1, "uncsa.edu"], ["University of Oregon", 1, "uoregon.edu"], ["University of Wisconsin", 1, "wisc.edu"], ["University of St. Andrews, Scotland", 1, "st-andrews.ac.uk"], ["US Military Academy at West Point", 1, "westpoint.edu"]
  ]},
  { year: 2017, schools: [
    ["American University of Paris", 1, "aup.edu"], ["Boston University", 1, "bu.edu"], ["Bryn Mawr University", 1, "brynmawr.edu"], ["California Lutheran University", 1, "callutheran.edu"], ["Cal Poly SLO", 1, "calpoly.edu"], ["Cornell", 1, "cornell.edu"], ["Duke", 1, "duke.edu"], ["Howard University", 1, "howard.edu"], ["Lawrence University", 1, "lawrence.edu"], ["New York University", 3, "nyu.edu"], ["UCLA", 1, "ucla.edu"], ["Queen’s University, Canada", 1, "queensu.ca"], ["Kings College London", 1, "kcl.ac.uk"], ["University of London", 1, "london.ac.uk"], ["University College, Dublin", 1, "ucd.ie"], ["University of Arizona", 1, "arizona.edu"], ["University of Calgary, Canada", 1, "ucalgary.ca"], ["UC Berkeley", 4, "berkeley.edu"], ["UC Davis", 2, "ucdavis.edu"], ["UC Riverside", 1, "ucr.edu"], ["UCSD", 2, "ucsd.edu"], ["UC Santa Cruz", 4, "ucsc.edu"], ["University of Mississippi", 1, "olemiss.edu"], ["University of San Francisco", 1, "usfca.edu"], ["USC", 1, "usc.edu"], ["University of Washington", 1, "uw.edu"]
  ]},
  { year: 2016, schools: [
    ["Baylor University", 1, "baylor.edu"], ["Boston University", 1, "bu.edu"], ["Cal State Channel Islands", 1, "csuci.edu"], ["Clark University", 1, "clarku.edu"], ["Indiana University", 1, "iu.edu"], ["Lehigh University", 1, "lehigh.edu"], ["New York University", 2, "nyu.edu"], ["Purdue University", 1, "purdue.edu"], ["Sarah Lawrence College", 1, "sarahlawrence.edu"], ["Suffolk University", 1, "suffolk.edu"], ["UC Berkeley", 3, "berkeley.edu"], ["University of Maryland", 1, "umd.edu"], ["USC", 1, "usc.edu"], ["University of Wisconsin", 2, "wisc.edu"], ["Virginia Tech", 1, "vt.edu"]
  ]},
  { year: 2015, schools: [
    ["Brown University", 1, "brown.edu"], ["CUNY - Hunter College", 1, "hunter.cuny.edu"], ["California Lutheran", 1, "callutheran.edu"], ["Cal Poly SLO", 1, "calpoly.edu"], ["Colorado College", 1, "coloradocollege.edu"], ["Concordia University - Montreal", 1, "concordia.ca"], ["Dickinson College", 1, "dickinson.edu"], ["Duke University", 1, "duke.edu"], ["Indiana University", 3, "iu.edu"], ["McGill University, Canada", 1, "mcgill.ca"], ["North Carolina State University", 1, "ncsu.edu"], ["Ohio State University", 1, "osu.edu"], ["San Jose State", 1, "sjsu.edu"], ["Siena College", 1, "siena.edu"], ["Syracuse University", 1, "syracuse.edu"], ["Tufts University", 1, "tufts.edu"], ["UC Berkeley", 2, "berkeley.edu"], ["UC Irvine", 1, "uci.edu"], ["UC Riverside", 1, "ucr.edu"], ["UCSB", 2, "ucsb.edu"], ["UCSD", 1, "ucsd.edu"], ["University of Colorado at Boulder", 2, "colorado.edu"], ["University of Washington", 2, "uw.edu"]
  ]}
];


// The local image filenames are kept separate from the source's exact names.
const emblems = {
  'umich.edu': 'umich.png', 'ucla.edu': 'ucla.png', 'berkeley.edu': 'berkeley-emblem.png',
  'ucsd.edu': 'ucsd.png', 'colorado.edu': 'colorado.png', 'princeton.edu': 'princeton-emblem.png',
  'cornell.edu': 'cornell.png', 'uci.edu': 'uci.png', 'bangor.ac.uk': 'bangor-emblem.png',
  'csun.edu': 'csun.png', 'oregonstate.edu': 'oregonstate-emblem.png',
  'northwestern.edu': 'northwestern.png', 'iu.edu': 'indiana.png',
  'uga.edu': 'georgia.png', 'wisc.edu': 'wisconsin.png', 'usc.edu': 'usc.png',
  'wsu.edu': 'wsu.png', 'sjsu.edu': 'sjsu.png', 'ucsb.edu': 'ucsb.png',
  'calpoly.edu': 'calpoly-emblem.png', 'sbcc.edu': 'sbcc.jpg', 'moorparkcollege.edu': 'moorpark-emblem.png',
  'ucsc.edu': 'ucsc.svg', 'barnard.edu': 'barnard.svg',
  'georgetown.edu': 'georgetown.svg', 'northeastern.edu': 'northeastern.svg',
  'umt.edu': 'montana-emblem.png', 'pepperdine.edu': 'pepperdine.png',
  'msu.edu': 'msu.png', 'viterbo.edu': 'viterbo-emblem.png',
  'tulane.edu': 'tulane.png', 'illinois.edu': 'illinois-emblem.png', 'st-andrews.ac.uk': 'standrews.svg',
  'virginia.edu': 'virginia.jpg', 'whitman.edu': 'whitman.webp', 'bu.edu': 'boston.svg',
  'csuci.edu': 'csuci.jpg', 'duke.edu': 'duke.svg', 'nyu.edu': 'nyu-emblem.png',
  'sdsu.edu': 'sdsu.png', 'cgc.edu': 'chandler.png', 'lmu.edu': 'lmu-emblem.png',
  'ucdavis.edu': 'ucdavis.png', 'ucmerced.edu': 'ucmerced-emblem.png', 'csus.edu': 'sacstate.png',
  'concordia.ca': 'concordia-emblem.png', 'lclark.edu': 'lewisclark.webp', 'piercecollege.edu': 'pierce.jpg',
  'purdue.edu': 'purdue.svg', 'sfsu.edu': 'sfsu.png', 'fitnyc.edu': 'fit.png',
  'du.edu': 'denver.jpg', 'usfca.edu': 'usf-emblem.png',
  'smc.edu': 'smc.png', 'american.edu': 'american.png',
  'ucr.edu': 'ucr-edu.svg',
  'unh.edu': 'unh-edu.svg',
  'usu.edu': 'usu-edu.svg',
  'fullerton.edu': 'fullerton-edu.svg',
  'ucdenver.edu': 'ucdenver-edu.svg',
  'newhaven.edu': 'newhaven-edu.png',
  'westpoint.edu': 'westpoint-edu.svg',
  'callutheran.edu': 'callutheran-edu.png',
  'howard.edu': 'howard-edu.svg',
  'arizona.edu': 'arizona-edu.svg',
  'uw.edu': 'uw-edu.svg',
  'baylor.edu': 'baylor-edu.svg',
  'umd.edu': 'umd-edu.svg',
  'vt.edu': 'vt-edu.svg',
  'ncsu.edu': 'ncsu-edu.svg',
  'osu.edu': 'osu-edu.svg',
  'syracuse.edu': 'syracuse-edu.svg',
  'fsu.edu': 'fsu-edu.svg',
  'byu.edu': 'byu-edu.svg',
  'smu.edu': 'smu-edu.svg',
  'lehigh.edu': 'lehigh-edu.png',
  'wustl.edu': 'wustl-edu.png',
  'ucm.es': 'ucm-es.png',
  'uoregon.edu': 'uoregon-edu.png',
  'ucalgary.ca': 'ucalgary-ca.png',
  'ucd.ie': 'ucd-ie.png',
  'olemiss.edu': 'olemiss-edu.png',
  'brown.edu': 'brown-edu.png',
  'mcgill.ca': 'mcgill-ca.png',
  'tufts.edu': 'tufts-edu.png',
  'queensu.ca': 'queensu-ca.png',
  'brynmawr.edu': 'brynmawr-edu.png',
  'coloradocollege.edu': 'coloradocollege-edu.png',
  'dickinson.edu': 'dickinson-edu.webp',
  'lawrence.edu': 'lawrence-edu.png',
  'kcl.ac.uk': 'kcl-ac-uk.png',
  'pratt.edu': 'pratt-edu.svg',
  'london.ac.uk': 'london-ac-uk.png',
  'iwu.edu': 'iwu-edu.jpg',
  'suffolk.edu': 'suffolk-edu.png',
  'aup.edu': 'aup-edu.jpg',
  'clarku.edu': 'clarku-edu.png',
  'siena.edu': 'siena-edu.jpg',
  'hunter.cuny.edu': 'hunter-cuny-edu.png',
  'acu.edu': 'acu-edu.png',
  'fidm.edu': 'fidm-edu.png',
  'otis.edu': 'otis-edu.png',
  'uncsa.edu': 'uncsa-edu.png',
  'sarahlawrence.edu': 'sarahlawrence-edu.webp'
};
// Use complete names for entries whose institution is identifiable from the list.
const fallbackAbbreviations = { 'fidm.edu': 'FIDM', 'american.edu': 'AU', 'smc.edu': 'SMC' };
const fullNames = {
  'umich.edu': 'University of Michigan, Ann Arbor',
  'ucla.edu': 'University of California, Los Angeles',
  'georgetown.edu': 'Georgetown University',
  'northwestern.edu': 'Northwestern University',
  'oregonstate.edu': 'Oregon State University',
  'northeastern.edu': 'Northeastern University',
  'berkeley.edu': 'University of California, Berkeley',
  'ucsc.edu': 'University of California, Santa Cruz',
  'bangor.ac.uk': 'Bangor University',
  'colorado.edu': 'University of Colorado Boulder',
  'wisc.edu': 'University of Wisconsin–Madison',
  'iu.edu': 'Indiana University Bloomington',
  'msu.edu': 'Michigan State University',
  'viterbo.edu': 'Viterbo University Conservatory for the Performing Arts',
  'csun.edu': 'California State University, Northridge',
  'ucsb.edu': 'University of California, Santa Barbara',
  'ucsd.edu': 'University of California, San Diego',
  'uci.edu': 'University of California, Irvine',
  'calpoly.edu': 'California Polytechnic State University, San Luis Obispo',
  'sjsu.edu': 'San José State University',
  'uga.edu': 'University of Georgia',
  'wsu.edu': 'Washington State University',
  'barnard.edu': 'Barnard College',
  'sbcc.edu': 'Santa Barbara City College',
  'moorparkcollege.edu': 'Moorpark College',
  'cornell.edu': 'Cornell University',
  'princeton.edu': 'Princeton University',
  'pepperdine.edu': 'Pepperdine University',
  'umt.edu': 'University of Montana',
  'usc.edu': 'University of Southern California',
  'tulane.edu': 'Tulane University', 'illinois.edu': 'University of Illinois Urbana-Champaign',
  'st-andrews.ac.uk': 'University of St Andrews', 'virginia.edu': 'University of Virginia',
  'whitman.edu': 'Whitman College', 'fidm.edu': 'Fashion Institute of Design & Merchandising',
  'bu.edu': 'Boston University', 'csuci.edu': 'California State University Channel Islands',
  'duke.edu': 'Duke University', 'nyu.edu': 'New York University',
  'sdsu.edu': 'San Diego State University', 'cgc.edu': 'Chandler-Gilbert Community College',
  'american.edu': 'American University', 'lmu.edu': 'Loyola Marymount University',
  'ucdavis.edu': 'University of California, Davis', 'ucmerced.edu': 'University of California, Merced',
  'csus.edu': 'California State University, Sacramento', 'concordia.ca': 'Concordia University, Montréal',
  'lclark.edu': 'Lewis & Clark College', 'piercecollege.edu': 'Los Angeles Pierce College',
  'purdue.edu': 'Purdue University', 'sfsu.edu': 'San Francisco State University',
  'smc.edu': 'Santa Monica College', 'fitnyc.edu': 'Fashion Institute of Technology, SUNY',
  'du.edu': 'University of Denver', 'usfca.edu': 'University of San Francisco'
};
// Dark backgrounds with an accent drawn from each institution's colors.
const schoolColors = {
  'umich.edu': ['#00274c', '#ffcb05'], 'ucla.edu': ['#2774ae', '#ffd100'],
  'georgetown.edu': ['#041e42', '#c7ced6'], 'northwestern.edu': ['#4e2a84', '#ffffff'],
  'oregonstate.edu': ['#292929', '#dc5b12'], 'northeastern.edu': ['#b5121b', '#ffffff'],
  'berkeley.edu': ['#003262', '#fdb515'], 'ucsc.edu': ['#003c6c', '#fdc700'],
  'colorado.edu': ['#242424', '#cfb87c'], 'bangor.ac.uk': ['#064d6d', '#ffffff'],
  'csun.edu': ['#ad1e2d', '#ffffff'], 'ucsb.edu': ['#003660', '#f4c548'],
  'ucsd.edu': ['#182b49', '#ffcd00'], 'uci.edu': ['#0064a4', '#ffd200'],
  'calpoly.edu': ['#154734', '#c5a85c'], 'sjsu.edu': ['#0055a2', '#e5a823'],
  'wisc.edu': ['#9b0000', '#ffffff'], 'uga.edu': ['#ba0c2f', '#ffffff'],
  'iu.edu': ['#990000', '#f0ede1'], 'viterbo.edu': ['#6e1d35', '#d3b47d'],
  'msu.edu': ['#18453b', '#ffffff'], 'wsu.edu': ['#981e32', '#d5d8da'],
  'barnard.edu': ['#1e3d7b', '#ffffff'], 'sbcc.edu': ['#a51c30', '#ffffff'],
  'moorparkcollege.edu': ['#174a73', '#ffffff'], 'cornell.edu': ['#b31b1b', '#ffffff'],
  'princeton.edu': ['#222222', '#f58025'], 'pepperdine.edu': ['#00205c', '#f58220'],
  'umt.edu': ['#660033', '#d0d0d0'], 'usc.edu': ['#990000', '#ffcc00'],
  'tulane.edu': ['#006747', '#9bd5d4'], 'illinois.edu': ['#13294b', '#ff5f05'],
  'st-andrews.ac.uk': ['#00539b', '#ffffff'], 'virginia.edu': ['#232d4b', '#e57200'],
  'whitman.edu': ['#123c69', '#e8d38a'], 'fidm.edu': ['#222222', '#ffffff'],
  'bu.edu': ['#cc0000', '#ffffff'], 'csuci.edu': ['#a51c30', '#ffffff'],
  'duke.edu': ['#003087', '#ffffff'], 'nyu.edu': ['#57068c', '#ffffff'],
  'sdsu.edu': ['#a6192e', '#ffffff'], 'cgc.edu': ['#006b6b', '#ffffff'],
  'american.edu': ['#003b71', '#e31837'], 'lmu.edu': ['#124f78', '#b92235'],
  'ucdavis.edu': ['#002855', '#ffbf00'], 'ucmerced.edu': ['#002f5f', '#e6a817'],
  'csus.edu': ['#043927', '#c4b581'], 'concordia.ca': ['#912338', '#c4a86a'],
  'lclark.edu': ['#d45b00', '#ffffff'], 'piercecollege.edu': ['#a91d32', '#ffffff'],
  'purdue.edu': ['#252525', '#ceb888'], 'sfsu.edu': ['#3e2868', '#cdb361'],
  'smc.edu': ['#004481', '#ffffff'], 'fitnyc.edu': ['#0054a6', '#ffffff'],
  'du.edu': ['#8b1734', '#cfb77b'], 'usfca.edu': ['#00543c', '#fdbb30']
};
// Approximate display order, not an official ranking. Different types of schools
// and specialized programs are not directly comparable. Edit these lists as needed.
const prestigeOrder = {
  2026: ['northwestern.edu', 'berkeley.edu', 'ucla.edu', 'umich.edu', 'georgetown.edu', 'northeastern.edu', 'colorado.edu', 'ucsc.edu', 'oregonstate.edu', 'bangor.ac.uk', 'csun.edu'],
  2025: ['berkeley.edu', 'ucla.edu', 'barnard.edu', 'ucsd.edu', 'uci.edu', 'wisc.edu', 'ucsb.edu', 'uga.edu', 'calpoly.edu', 'iu.edu', 'msu.edu', 'sjsu.edu', 'wsu.edu', 'viterbo.edu', 'sbcc.edu', 'moorparkcollege.edu'],
  2024: ['princeton.edu', 'cornell.edu', 'berkeley.edu', 'ucla.edu', 'usc.edu', 'ucsd.edu', 'wisc.edu', 'ucsb.edu', 'pepperdine.edu', 'umt.edu', 'moorparkcollege.edu'],
  2023: ['cornell.edu', 'berkeley.edu', 'ucla.edu', 'virginia.edu', 'st-andrews.ac.uk', 'illinois.edu', 'tulane.edu', 'whitman.edu', 'ucsc.edu', 'fidm.edu'],
  2022: ['duke.edu', 'berkeley.edu', 'ucla.edu', 'umich.edu', 'nyu.edu', 'ucsd.edu', 'bu.edu', 'wisc.edu', 'colorado.edu', 'sdsu.edu', 'csuci.edu', 'cgc.edu'],
  2021: ['duke.edu', 'cornell.edu', 'ucdavis.edu', 'uci.edu', 'uga.edu', 'lmu.edu', 'american.edu', 'ucmerced.edu', 'ucsc.edu', 'sdsu.edu', 'csuci.edu'],
  2020: ['ucla.edu', 'umich.edu', 'usc.edu', 'ucsd.edu', 'ucdavis.edu', 'wisc.edu', 'ucsb.edu', 'purdue.edu', 'calpoly.edu', 'ucsc.edu', 'usfca.edu', 'du.edu', 'concordia.ca', 'lclark.edu', 'fitnyc.edu', 'sfsu.edu', 'csus.edu', 'smc.edu', 'piercecollege.edu', 'moorparkcollege.edu'],
  2019: ['wustl.edu', 'berkeley.edu', 'ucla.edu', 'georgetown.edu', 'usc.edu', 'lehigh.edu', 'uci.edu', 'ucdavis.edu', 'wisc.edu', 'northeastern.edu', 'ucsb.edu', 'st-andrews.ac.uk', 'ucr.edu', 'ucsc.edu', 'calpoly.edu', 'lmu.edu', 'pratt.edu', 'unh.edu', 'usu.edu'],
  2018: ['cornell.edu', 'umich.edu', 'lehigh.edu', 'uncsa.edu', 'ucdavis.edu', 'bu.edu', 'wisc.edu', 'ucsb.edu', 'ucm.es', 'st-andrews.ac.uk', 'uoregon.edu', 'ucsc.edu', 'calpoly.edu', 'fsu.edu', 'smu.edu', 'pepperdine.edu', 'otis.edu', 'acu.edu', 'byu.edu', 'fullerton.edu', 'csun.edu', 'iwu.edu', 'colorado.edu', 'ucdenver.edu', 'newhaven.edu', 'westpoint.edu'],
  2017: ['duke.edu', 'cornell.edu', 'berkeley.edu', 'ucla.edu', 'usc.edu', 'nyu.edu', 'ucsd.edu', 'ucdavis.edu', 'bu.edu', 'brynmawr.edu', 'queensu.ca', 'ucd.ie', 'uw.edu', 'ucr.edu', 'ucsc.edu', 'calpoly.edu', 'howard.edu', 'aup.edu', 'callutheran.edu', 'lawrence.edu', 'kcl.ac.uk', 'london.ac.uk', 'arizona.edu', 'ucalgary.ca', 'olemiss.edu', 'usfca.edu'],
  2016: ['berkeley.edu', 'usc.edu', 'nyu.edu', 'lehigh.edu', 'bu.edu', 'wisc.edu', 'umd.edu', 'purdue.edu', 'iu.edu', 'baylor.edu', 'csuci.edu', 'clarku.edu', 'sarahlawrence.edu', 'suffolk.edu', 'vt.edu'],
  2015: ['brown.edu', 'duke.edu', 'berkeley.edu', 'tufts.edu', 'mcgill.ca', 'ucsd.edu', 'uci.edu', 'ucsb.edu', 'uw.edu', 'ucr.edu', 'calpoly.edu', 'iu.edu', 'hunter.cuny.edu', 'callutheran.edu', 'coloradocollege.edu', 'concordia.ca', 'dickinson.edu', 'ncsu.edu', 'osu.edu', 'sjsu.edu', 'siena.edu', 'syracuse.edu', 'colorado.edu']
};
// Build lookups once for each class; unlisted schools retain their original order.
const prestigeIndexes = Object.fromEntries(Object.entries(prestigeOrder).map(([year, domains]) =>
  [year, new Map(domains.map((domain, index) => [domain, index]))]
));
const years = [...classes].sort((a, b) => a.year - b.year);
const stage = document.querySelector('#stage');
const title = document.querySelector('#current-title');
const focusHeading = title || document.querySelector('#commitments-heading');
const details = document.querySelector('#current-details');
const back = document.querySelector('#back');
const instructions = document.querySelector('#instructions');
let current = years.length - 1;
let expanded = false;
let flightTimer;
let flights = [];
let returning = false;

// Motion follows the device's "reduce motion" setting, checked each time it
// matters, so turning it on or off applies right away. With it on, the orbits
// and globes hold still (commitments.css) and every change happens instantly.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const animationsAllowed = () => !reduceMotion.matches && !document.hidden;

function makeSystem(classData, miniature = false) {
  const system = document.createElement('div');
  system.className = 'system';
  system.dataset.year = classData.year;
  // Start each orbit where it would be if it had been turning all along, so
  // re-drawing a system (switching years) doesn't make its moons jump.
  const seconds = performance.now() / 1000;
  system.style.setProperty('--spin-delay', `${-(seconds % 24)}s`);
  if (!miniature && !expanded) {
    const zoomArea = document.createElement('button');
    zoomArea.type = 'button';
    zoomArea.className = 'zoom-area';
    zoomArea.setAttribute('aria-label', `Enlarge Class of ${classData.year}`);
    zoomArea.addEventListener('click', openExpanded);
    system.append(zoomArea);
  }
  const radii = (classData.year <= 2019 && classData.schools.length > 18) ? [18.5, 27, 35.5, 44.5] : [18.5, 31.5, 44.5];
  if (radii.length > 3) system.classList.add('dense-system');
  for (const [ring, radius] of radii.entries()) {
    const line = document.createElement('span');
    line.className = 'orbit';
    line.style.setProperty('--restore-delay', `${ring * 180}ms`);
    line.style.width = `${radius * 2}%`;
    line.style.height = `${radius * 2}%`;
    system.append(line);
  }
  const planet = document.createElement(miniature ? 'span' : 'button');
  if (!miniature) {
    planet.type = 'button';
    planet.setAttribute('aria-label', `Enlarge Class of ${classData.year}`);
    planet.addEventListener('click', openExpanded);
  }
  planet.className = 'planet';
  planet.innerHTML = `<canvas class="globe-surface" aria-hidden="true"></canvas><span class="class-label"><span>Class of</span><strong>${classData.year}</strong></span>`;
  system.append(planet);
  const schools = classData.schools;
  const sizes = radii.length > 3 ? [4, 5, Math.floor((schools.length - 9) / 2), Math.ceil((schools.length - 9) / 2)] : schools.length > 13 ? [4, 5, schools.length - 9] : [3, 4, schools.length - 7];
  // Reserve the middle ring for multi-moon groups, keeping the inner and
  // outer rings clear of the largest collision envelopes.
  const ringSchools = sizes.map(() => []);
  const multi = schools.filter(school => school[1] > 1).sort((a, b) => b[1] - a[1]);
  multi.forEach(school => {
    const preferred = 1;
    const ring = ringSchools[preferred].length < sizes[preferred] ? preferred : ringSchools.findIndex((items, i) => items.length < sizes[i]);
    ringSchools[ring].push(school);
  });
  schools.filter(school => school[1] === 1).forEach(school => {
    const ring = ringSchools.findIndex((items, i) => items.length < sizes[i]);
    ringSchools[ring].push(school);
  });
  let index = 0;
  sizes.forEach((amount, ring) => {
    const orbiting = document.createElement('div');
    orbiting.className = 'orbiting';
    const orbitSeconds = [120, 165, 210, 255][ring];
    orbiting.style.setProperty('--duration', `${orbitSeconds}s`);
    orbiting.style.setProperty('--orbit-delay', `${-(seconds % orbitSeconds)}s`);
    for (let i = 0; i < amount; i++) {
      const [sourceName, count, domain] = ringSchools[ring][i];
      index++;
      const name = fullNames[domain] || sourceName;
      const angle = (360 / amount * i + ring * 26 - 90) * Math.PI / 180;
      const cluster = document.createElement('div');
      cluster.className = 'cluster-position';
      const offsetX = Math.cos(angle) * radii[ring];
      const offsetY = Math.sin(angle) * radii[ring];
      cluster.style.left = `${50 + offsetX}%`;
      cluster.style.top = `${50 + offsetY}%`;
      // Move this group from the exact center to its normal orbital position.
      cluster.style.setProperty('--restore-x', `${-offsetX}cqi`);
      cluster.style.setProperty('--restore-y', `${-offsetY}cqi`);
      cluster.style.setProperty('--restore-delay', `${(index - 1) * 65}ms`);
      const counter = document.createElement('div');
      counter.className = 'counter';
      // One focusable target and one label represent the entire university group.
      const target = document.createElement(miniature ? 'span' : 'button');
      target.className = 'cluster-target';
      target.school = { name, count, domain };
      const groupDiameter = 1 + 0.2 * (count - 1);
      target.style.setProperty('--group-diameter', groupDiameter);
      if (!miniature) {
        target.type = 'button';
        target.setAttribute('aria-label', `${count > 1 ? `${count}x ` : ''}${name}${expanded ? '' : '. Enlarge class view'}`);
        target.addEventListener('click', openExpanded);
      }
      const clusterSpin = document.createElement('span');
      clusterSpin.className = count > 1 ? 'cluster-spin multiple' : 'cluster-spin';
      for (let moonIndex = 0; moonIndex < count; moonIndex++) {
        const moon = document.createElement('span');
        moon.setAttribute('aria-hidden', 'true');
        moon.className = 'moon';
        const moonAngle = (Math.PI * 2 / count * moonIndex) - Math.PI / 2;
        // Keep the gap between adjacent moons fixed. Extra space in larger
        // groups goes into the moon diameters, not increasing that gap.
        const gap = 0.14; // relative to the diameter of a single moon
        const sine = count === 1 ? 1 : Math.sin(Math.PI / count);
        const moonScale = count === 1 ? 1 : (groupDiameter - gap / sine) / (1 + 1 / sine);
        const distance = count === 1 ? 0 : groupDiameter - moonScale;
        moon.style.setProperty('--moon-scale', moonScale);
        moon.style.setProperty('--moon-x', `${Math.cos(moonAngle) * distance}em`);
        moon.style.setProperty('--moon-y', `${Math.sin(moonAngle) * distance}em`);
        const image = emblems[domain];
        if (image) {
          const img = document.createElement('img');
          img.src = `university-emblems/${image}`;
          img.alt = '';
          img.addEventListener('error', () => img.remove());
          moon.append(img);
        }
        const initials = document.createElement('span');
        initials.className = 'initials';
        initials.textContent = fallbackAbbreviations[domain] || name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
        moon.prepend(initials);
        clusterSpin.append(moon);
      }
      target.append(clusterSpin);
      if (!miniature) {
        const label = document.createElement('span');
        label.className = 'tooltip';
        label.textContent = `${count > 1 ? `${count}x ` : ''}${name}`;
        target.append(label);
      }
      counter.append(target);
      cluster.append(counter);
      orbiting.append(cluster);
    }
    system.append(orbiting);
  });
  return system;
}

function clearFlights() {
  clearTimeout(flightTimer);
  flights.forEach(animation => animation.cancel());
  flights = [];
  stage.querySelectorAll('.flying-moon').forEach(node => node.remove());
}

function fitCardNames() {
  if (matchMedia('(max-width: 700px)').matches) {
    stage.querySelectorAll('.card-name').forEach(label => { label.style.fontSize = ''; });
    return;
  }
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  context.font = '700 14px Inter, system-ui, sans-serif';
  stage.querySelectorAll('.card-name').forEach(label => {
    const needed = context.measureText(label.textContent).width;
    if (needed > 0 && label.clientWidth > 0) {
      label.style.fontSize = `${Math.max(6, Math.min(14, 14 * label.clientWidth / needed))}px`;
    }
  });
}
window.addEventListener('resize', () => { if (expanded) fitCardNames(); });

function openExpanded() {
  if (expanded || returning) return;
  settleSwitch(); // finish any year-switch slide first so positions are final
  // Read all current positions before changing visibility or moving focus.
  const stageBounds = stage.getBoundingClientRect();
  const targets = [...stage.querySelectorAll('.main-system .cluster-target')];
  const positions = prestigeIndexes[years[current].year];
  const groups = targets.map((target, sourceIndex) => ({
    ...target.school,
    sourceIndex,
    moons: [...target.querySelectorAll('.moon')].map(moon => ({
      bounds: moon.getBoundingClientRect(),
      visual: moon.cloneNode(true)
    }))
  })).sort((a, b) => (positions?.get(a.domain) ?? Infinity) - (positions?.get(b.domain) ?? Infinity) || a.sourceIndex - b.sourceIndex);
  expanded = true;
  back.hidden = false;
  if (instructions) instructions.textContent = 'University commitments for this class.';
  const list = document.createElement('div');
  list.className = 'expanded-list';
  list.setAttribute('aria-label', `Class of ${years[current].year} university commitments`);
  const perColumn = Math.ceil(groups.length / 2);
  list.style.setProperty('--rows', perColumn);
  groups.forEach((group, index) => {
    const card = document.createElement('div');
    card.className = 'university-card';
    card.style.gridColumn = index % 2 === 0 ? '1' : '3';
    card.style.gridRow = `${Math.floor(index / 2) + 1}`;
    const [background, accent] = schoolColors[group.domain] || ['#123c69', '#ffffff'];
    card.style.setProperty('--school-color', background);
    card.style.setProperty('--school-accent', accent);
    const icon = document.createElement('span');
    icon.className = 'card-icon';
    const imageFile = emblems[group.domain];
    if (imageFile) {
      const img = document.createElement('img');
      img.src = `university-emblems/${imageFile}`;
      img.alt = '';
      icon.append(img);
    }
    if (!imageFile) {
      icon.textContent = fallbackAbbreviations[group.domain] || group.name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
    }
    const text = document.createElement('span');
    text.className = 'card-name';
    text.textContent = `${group.count > 1 ? `${group.count}x ` : ''}${group.name}`;
    card.title = text.textContent;
    card.append(icon, text);
    list.append(card);
    group.destination = icon;
    group.card = card;
  });
  stage.append(list);
  // On small screens the list participates in page flow and needs no flight animation.
  if (matchMedia('(max-width: 700px)').matches) {
    stage.classList.add('is-expanded');
    list.classList.add('settled');
    back.focus({ preventScroll: true });
    return;
  }
  fitCardNames();
  // Position destinations before hiding the orbits; the central planet stays in place.
  groups.forEach(group => { group.end = group.destination.getBoundingClientRect(); });
  stage.classList.add('is-expanded');
  back.focus({ preventScroll: true });
  const animate = !matchMedia('(max-width: 700px)').matches && animationsAllowed();
  if (!animate) {
    list.classList.add('settled');
    return;
  }
  groups.forEach(group => group.moons.forEach(({bounds, visual}) => {
    visual.className = 'flying-moon';
    visual.setAttribute('aria-hidden', 'true');
    visual.style.left = `${bounds.left - stageBounds.left}px`;
    visual.style.top = `${bounds.top - stageBounds.top}px`;
    visual.style.width = `${bounds.width}px`;
    visual.style.height = `${bounds.height}px`;
    stage.append(visual);
    const dx = group.end.left + group.end.width / 2 - (bounds.left + bounds.width / 2);
    const dy = group.end.top + group.end.height / 2 - (bounds.top + bounds.height / 2);
    const scale = group.end.width / bounds.width;
    flights.push(visual.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1 }
    ], { duration: 850, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' }));
  }));
  flightTimer = setTimeout(() => {
    list.classList.add('settled');
    clearFlights();
  }, 850);
}
function render() {
  const data = years[current];
  if (title) title.textContent = `Class of ${data.year}`;
  if (details) details.textContent = `${data.schools.reduce((sum, school) => sum + school[1], 0)} commitments`;
  if (instructions) instructions.textContent = 'Hover over an emblem to see the university. Select anywhere within the outer orbit to see the full list.';
  back.hidden = !expanded;
  stage.classList.toggle('is-expanded', expanded);
  // Keep any small globes still sliding off the side (see switchClass).
  [...stage.children].forEach(child => { if (!child.classList.contains('leaving')) child.remove(); });
  if (!expanded && current > 0) stage.append(makeNeighbor(years[current - 1], current - 1, 'previous'));
  else if (!expanded) stage.append(Object.assign(document.createElement('div'), {className: 'neighbor-placeholder'}));
  const main = document.createElement('div');
  main.className = 'main-system';
  main.append(makeSystem(data));
  stage.append(main);
  if (!expanded && current < years.length - 1) stage.append(makeNeighbor(years[current + 1], current + 1, 'next'));
  else if (!expanded) stage.append(Object.assign(document.createElement('div'), {className: 'neighbor-placeholder'}));
  // Paint the new globes right away (before any switch animation snapshots them).
  globes.refresh();
}
function makeNeighbor(data, index, direction) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `neighbor ${direction}`;
  button.setAttribute('aria-label', `View Class of ${data.year}`);
  const visual = makeSystem(data, true);
  visual.setAttribute('aria-hidden', 'true');
  button.append(visual);
  const label = document.createElement('span');
  label.className = 'neighbor-label';
  label.textContent = `Class of ${data.year}`;
  button.dataset.year = data.year;
  button.append(label);
  // event.detail is 0 for Enter or Space: then keep focus on the arrow side.
  button.addEventListener('click', event => switchClass(index, event.detail === 0));
  return button;
}
// Switching years. Every globe slides (and grows or shrinks) from wherever it
// is on screen at the moment of the click to its new spot, with its "Class
// of" label riding along underneath. Because it always starts from the
// current position, a new click can redirect a slide that's still going:
// click as fast as you like and the globes just keep moving.
const SWITCH_MS = 800;
const SWITCH_EASE = 'cubic-bezier(.25,.7,.25,1)';
const switchAnimations = new Set();

function boxInStage(element) {
  const s = stage.getBoundingClientRect();
  const r = element.getBoundingClientRect();
  return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2, top: r.top - s.top, left: r.left - s.left, width: r.width, height: r.height };
}

function track(animation, onDone) {
  switchAnimations.add(animation);
  // Clean up even if the slide gets cut short.
  const done = () => { switchAnimations.delete(animation); onDone?.(); };
  animation.finished.then(done, done);
  return animation;
}

// Jump every running slide to its end (used before opening the list).
function settleSwitch() {
  [...switchAnimations].forEach(animation => animation.finish());
  stage.querySelectorAll('.neighbor.leaving').forEach(node => node.remove());
}

function switchClass(index, fromKeyboard = false) {
  if (returning || expanded) return;
  if (index < 0 || index >= years.length || index === current) return;
  const direction = index < current ? -1 : 1; // -1: an earlier class, everything moves right
  const show = () => {
    current = index;
    render();
    // Keyboard users land back on the same arrow, so Enter can be pressed again.
    const sameSide = fromKeyboard && stage.querySelector(`:scope > .neighbor.${direction < 0 ? 'previous' : 'next'}`);
    (sameSide || focusHeading)?.focus({ preventScroll: true });
  };
  if (!animationsAllowed()) {
    settleSwitch();
    show();
    return;
  }

  // 1. Where every globe is right now, including ones mid-slide.
  const was = new Map();
  stage.querySelectorAll('.system[data-year]').forEach(system => was.set(system.dataset.year, boxInStage(system)));

  // 2. Small globes that won't be shown anymore keep floating where they are
  //    and slide off the side, instead of vanishing.
  const shown = new Set([index - 1, index, index + 1].filter(i => i >= 0 && i < years.length).map(i => String(years[i].year)));
  const leaving = [...stage.querySelectorAll(':scope > .neighbor')].filter(node => !shown.has(node.dataset.year));
  leaving.forEach(node => {
    if (node.classList.contains('leaving')) return; // already on its way out
    const box = boxInStage(node);
    node.classList.add('leaving');
    node.disabled = true;
    node.tabIndex = -1;
    Object.assign(node.style, { position: 'absolute', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, margin: '0' });
    track(node.animate(
      [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${direction * -60}%)`, opacity: 0 }],
      { duration: SWITCH_MS, easing: SWITCH_EASE, fill: 'forwards' }
    ), () => node.remove());
    // Backup in case the browser isn't drawing frames (like a background tab).
    setTimeout(() => node.remove(), SWITCH_MS + 200);
  });

  // 3. Draw the new arrangement (the leaving globes stay where they are).
  show();

  // 4. Slide each globe from where it was to where it is now.
  stage.querySelectorAll(':scope > .neighbor:not(.leaving) .system[data-year], :scope > .main-system .system[data-year]').forEach(system => {
    const to = boxInStage(system);
    const from = was.get(system.dataset.year);
    const button = system.closest('.neighbor');
    const label = button?.querySelector('.neighbor-label');
    if (!from) {
      if (!button) return;
      // A class coming into view slides in from the side it's arriving on.
      track(button.animate(
        [{ transform: `translateX(${direction * 60}%)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
        { duration: SWITCH_MS, easing: SWITCH_EASE }
      ));
      return;
    }
    const dx = from.x - to.x;
    const dy = from.y - to.y;
    const scale = from.width / to.width;
    track(system.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${scale})`, transformOrigin: 'center' }, { transform: 'none', transformOrigin: 'center' }],
      { duration: SWITCH_MS, easing: SWITCH_EASE }
    ));
    if (label) {
      // The label starts under the globe's old position and rides along.
      const spot = boxInStage(label);
      const gap = spot.top - (to.top + to.height);
      const startX = from.x - spot.x;
      const startY = (from.top + from.height + gap) - spot.top;
      track(label.animate(
        [{ transform: `translate(${startX}px, ${startY}px)` }, { transform: 'none' }],
        { duration: SWITCH_MS, easing: SWITCH_EASE }
      ));
    }
  });
}

function restoreOrbitView() {
  clearFlights();
  stage.querySelector('.expanded-list')?.remove();
  stage.classList.remove('is-closing', 'is-expanded');
  expanded = false;
  back.hidden = true;
  focusHeading?.focus({ preventScroll: true });
  if (instructions) instructions.textContent = 'Hover over an emblem to see the university. Select anywhere within the outer orbit to see the full list.';
  stage.classList.add('is-restoring');
  flightTimer = setTimeout(() => {
    stage.classList.remove('is-restoring');
    returning = false;
    back.disabled = false;
  }, 750 + Math.max(0, years[current].schools.length - 1) * 65 + 100);
}

function closeExpanded() {
  if (!expanded || returning) return;
  returning = true;
  back.disabled = true;
  // If Back was pressed during the outward flight, show the final icons first.
  const list = stage.querySelector('.expanded-list');
  clearFlights();
  const animate = !matchMedia('(max-width: 700px)').matches && animationsAllowed();
  if (!animate) {
    stage.querySelector('.expanded-list')?.remove();
    stage.classList.remove('is-expanded');
    expanded = false;
    returning = false;
    back.hidden = true;
    back.disabled = false;
    if (instructions) instructions.textContent = 'Hover over an emblem to see the university. Select anywhere within the outer orbit to see the full list.';
    focusHeading?.focus({ preventScroll: true });
    return;
  }
  list.classList.add('settled');
  stage.classList.add('is-closing');
  flightTimer = setTimeout(() => {
    const stageBounds = stage.getBoundingClientRect();
    const planetBounds = stage.querySelector('.main-system .planet').getBoundingClientRect();
    const centerX = planetBounds.left + planetBounds.width / 2;
    const centerY = planetBounds.top + planetBounds.height / 2;
    list.querySelectorAll('.card-icon').forEach(icon => {
      const bounds = icon.getBoundingClientRect();
      const visual = icon.cloneNode(true);
      visual.className = 'flying-moon';
      visual.setAttribute('aria-hidden', 'true');
      visual.style.left = `${bounds.left - stageBounds.left}px`;
      visual.style.top = `${bounds.top - stageBounds.top}px`;
      visual.style.width = `${bounds.width}px`;
      visual.style.height = `${bounds.height}px`;
      stage.append(visual);
      const dx = centerX - (bounds.left + bounds.width / 2);
      const dy = centerY - (bounds.top + bounds.height / 2);
      flights.push(visual.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(.3)`, opacity: 1 }
      ], { duration: 750, easing: 'cubic-bezier(.4,0,.8,.5)', fill: 'forwards' }));
    });
    list.classList.add('icons-flying');
    flightTimer = setTimeout(restoreOrbitView, 750);
  }, 180);
}
// ---------- Spinning globes ----------
// Each class's planet is a globe. island-world.svg is a flat 2:1 map (like a
// world map: across = longitude, down = latitude). To wrap it onto a sphere,
// every pixel of the round planet is turned into spherical coordinates:
//   x, y on the disk  ->  z = sqrt(1 - x² - y²)   (how far it bulges toward you)
//   latitude  = asin(-y),  longitude = atan2(x, z)
// and the map color at that latitude and longitude is copied in. That's an
// orthographic projection, which is how a real ball looks from far away: land
// moves fastest across the middle and squeezes together near the edges.
// Spinning the globe only adds to the longitude, so the slow math (asin,
// atan2) runs once per canvas size and each frame is just copying colors.
const globes = (() => {
  const SECONDS_PER_TURN = 60;
  const MAP_W = 800;
  const MAP_H = 400;
  const views = new Map(); // canvas -> { size, longitude, row, image }
  // Redraw a globe when its planet changes size (like the bigger planet in
  // the phone list view).
  const resized = new ResizeObserver(() => drawAll());
  let map = null;
  let frame = 0;
  let lastDraw = 0;
  let onScreen = true;

  // Read the map's pixels once.
  const source = new Image();
  source.src = 'island-world.svg';
  source.decode().then(() => {
    const canvas = document.createElement('canvas');
    canvas.width = MAP_W;
    canvas.height = MAP_H;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(source, 0, 0, MAP_W, MAP_H);
    map = context.getImageData(0, 0, MAP_W, MAP_H).data;
    drawAll();
    start();
  }).catch(() => { /* no map: the planet keeps its plain ocean color */ });

  // For a canvas of `size` pixels, where on the map each pixel comes from.
  function project(size) {
    const longitude = new Float32Array(size * size).fill(-1); // -1 = off the globe
    const row = new Int32Array(size * size);
    const radius = size / 2;
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = (px + 0.5 - radius) / radius;
        const y = (py + 0.5 - radius) / radius;
        const flat = x * x + y * y;
        if (flat > 1) continue;
        const z = Math.sqrt(1 - flat);
        const latitude = Math.asin(-y);          // -π/2 (bottom) … π/2 (top)
        const i = py * size + px;
        longitude[i] = Math.atan2(x, z) / (2 * Math.PI) + 0.5; // 0 … 1 around the map
        const v = Math.min(MAP_H - 1, Math.floor((0.5 - latitude / Math.PI) * MAP_H));
        row[i] = v * MAP_W;
      }
    }
    return { longitude, row };
  }

  function prepare(canvas) {
    const size = Math.max(8, Math.min(400, Math.round(canvas.clientWidth * (window.devicePixelRatio || 1))));
    let view = views.get(canvas);
    if (view && view.size === size) return view;
    canvas.width = size;
    canvas.height = size;
    if (!views.has(canvas)) resized.observe(canvas);
    view = { size, ...project(size), image: new ImageData(size, size) };
    views.set(canvas, view);
    return view;
  }

  function draw(canvas, turn) {
    if (!map || !canvas.isConnected || !canvas.clientWidth) return;
    const view = prepare(canvas);
    const { longitude, row, image } = view;
    const out = image.data;
    for (let i = 0; i < longitude.length; i++) {
      const lon = longitude[i];
      if (lon < 0) continue;
      let u = lon - turn;
      u -= Math.floor(u);
      const from = (row[i] + ((u * MAP_W) | 0)) * 4;
      const to = i * 4;
      out[to] = map[from];
      out[to + 1] = map[from + 1];
      out[to + 2] = map[from + 2];
      out[to + 3] = map[from + 3];
    }
    canvas.getContext('2d').putImageData(image, 0, 0);
  }

  // How far round the globes are: one full turn per minute, shared by every
  // globe so switching years doesn't make them jump. Still when motion is off.
  const turnNow = () => reduceMotion.matches ? 0 : (performance.now() / 1000 / SECONDS_PER_TURN) % 1;

  function drawAll() {
    for (const canvas of views.keys()) {
      if (!canvas.isConnected) { views.delete(canvas); resized.unobserve(canvas); }
    }
    const turn = turnNow();
    stage.querySelectorAll('canvas.globe-surface').forEach(canvas => draw(canvas, turn));
  }

  function tick(now) {
    frame = 0;
    if (now - lastDraw >= 33) { // about 30 frames a second is plenty for a slow spin
      lastDraw = now;
      drawAll();
    }
    start();
  }

  function start() {
    if (frame || !map || !onScreen || document.hidden || reduceMotion.matches) return;
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) start(); else stop();
  }).observe(stage);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener('change', () => { stop(); drawAll(); start(); });

  return { refresh: drawAll };
})();

// ---------- Slowing a ring down on hover ----------
// Pointing at (or tabbing to) an emblem eases that ring to a stop instead of
// freezing it instantly, and leaving eases it back up to full speed. The
// orbits are CSS animations; this changes how fast they play, a little each
// frame, so the moons coast to a stop and pick up speed again.
const ringSpeeds = (() => {
  const EASE_MS = 600; // time to coast to a stop, or to get back up to speed
  const rings = new Map(); // ring element -> { rate, from, to, start }
  let frame = 0;

  // Gentle at both ends: starts slowly, speeds up, then settles.
  const easeInOut = t => 0.5 - Math.cos(Math.PI * t) / 2;

  const orbitAnimations = ring => ring.getAnimations({ subtree: true })
    .filter(animation => ['rotate', 'counter', 'counter-moon'].includes(animation.animationName));

  function step(now) {
    frame = 0;
    for (const [ring, state] of rings) {
      if (!ring.isConnected) { rings.delete(ring); continue; }
      const t = Math.min(1, (now - state.start) / EASE_MS);
      state.rate = state.from + (state.to - state.from) * easeInOut(t);
      orbitAnimations(ring).forEach(animation => animation.updatePlaybackRate(state.rate));
      if (t === 1 && state.to === 1) rings.delete(ring);
    }
    const moving = [...rings.values()].some(state => state.rate !== state.to);
    if (moving) frame = requestAnimationFrame(step);
  }

  function aim(ring, target) {
    if (!ring || reduceMotion.matches) return;
    const state = rings.get(ring) || { rate: 1, to: 1 };
    if (state.to === target) return;
    // Start from the current speed, so changing your mind mid-way is smooth too.
    Object.assign(state, { from: state.rate, to: target, start: performance.now() });
    rings.set(ring, state);
    if (!frame) frame = requestAnimationFrame(step);
  }

  // Which ring an event is about: only the big system's emblems react.
  const ringOf = node => node?.closest?.('.main-system .cluster-target')?.closest('.orbiting');
  stage.addEventListener('pointerover', event => {
    const ring = ringOf(event.target);
    if (ring && !ring.contains(event.relatedTarget)) aim(ring, 0);
  });
  stage.addEventListener('pointerout', event => {
    const ring = ringOf(event.target);
    if (ring && ringOf(event.relatedTarget) !== ring) aim(ring, 1);
  });
  stage.addEventListener('focusin', event => {
    const target = event.target.closest?.('.main-system .cluster-target');
    if (target?.matches(':focus-visible')) aim(ringOf(target), 0);
  });
  stage.addEventListener('focusout', event => aim(ringOf(event.target), 1));
})();

back.addEventListener('click', closeExpanded);
render();

