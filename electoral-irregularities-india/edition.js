const edition = {
  "margins": [
    74,
    538
  ],
  "cover": {
    "title": "Electoral Irregularities in the World's Largest Democracy",
    "authors": "Sabyasachi Das",
    "source": "SSRN Working Paper 4512936 · September 23, 2025",
    "page": 1,
    "from": 257.2,
    "to": 431.4,
    "question": "Why did India's ruling party win so many close races in 2019?",
    "context": "Close elections should split roughly evenly between the two leading parties.",
    "answer": "The pattern fits electoral manipulation, especially against Muslim voters, more than extra campaigning.",
    "display": "\\rho(0) = 3.34",
    "abstract": "Erosion of trust in the honesty of elections and concomitant weakening of democratic institutions and practices are growing concerns across democracies today. This paper contributes to the discussion by statistically detecting and examining a rare electoral irregularity observed in 2019 general election in India – the incumbent party won disproportionately more seats than it lost in closely contested constituencies. To examine whether this is due to electoral manipulation or effective campaigning by the ruling party, the paper tests for endogenous sorting of close election constituencies into close victories and losses by applying the regression discontinuity design and related methods on various pre-election outcomes utilizing several unique datasets. The evidence presented is consistent with electoral manipulation and is less supportive of the campaigning hypothesis. Manipulation appears to take the form of electoral discrimination against India’s largest minority group – Muslims, partly facilitated by weak monitoring by election observers. The results present a worrying development for the future of the World’s largest democracy.",
    "story": [
      {
        "title": "Are close elections a coin flip?",
        "text": "In 2019 the BJP won 41 of the 59 Indian parliamentary seats decided by a margin of 0.05 or less. If near-ties were coin flips, that run - 69% - would be a near miracle: the chance of 41 or more heads in 59 fair tosses is under 0.2%."
      },
      {
        "title": "A jump at zero leaves a fingerprint.",
        "text": "Shift every close race toward a party and the whole distribution moves; nothing special happens at zero. But a party that knows which races it is about to lose, and pulls only those over the line, leaves a jump in the density of its win margin right at zero. In 2019 the BJP showed a relative jump of $\\rho(0)=3.34$ (Finding 2), unlike any national election since 1977."
      },
      {
        "title": "The evidence fits manipulation.",
        "text": "Barely won seats had slower voter-list growth, more turnout revisions, more pliable counting observers and a weaker Muslim-share penalty. Visits and rallies showed no jump. The tests do not prove fraud, and the 9 to 18 excess wins fall short of the BJP's 31-seat majority margin - but the capability was there."
      }
    ]
  },
  "groups": [
    [
      0,
      "Prelude"
    ],
    [
      1,
      "The anomaly"
    ],
    [
      5,
      "Precise control"
    ],
    [
      6,
      "Campaigning tested"
    ],
    [
      8,
      "Manipulation markers"
    ],
    [
      12,
      "Forensics and scope"
    ]
  ],
  "scenes": [
    {
      "key": "threshold",
      "label": "A fair coin",
      "location": "Section IV · The density test",
      "title": "Should a very close race be a coin flip?",
      "page": 12,
      "from": 428.9,
      "to": 575.3,
      "layout": "theorem",
      "result": "d_margin",
      "takeaway": "If close races split fairly, the density of win margins is smooth at zero. A jump at zero means one side is winning more near-ties than it loses.",
      "intro": "In a fair election, a seat decided by a handful of votes is a coin flip: conditional on the race being close, either leading party should win about half the time. If one party instead wins far more near-ties than it loses, its win margins pile up just to the right of zero and thin out to the left. The McCrary density test looks for exactly that jump at zero [63, 19].",
      "answer": "The running variable is each party's win margin: negative when it lost, positive when it won, so zero is the point where a seat changes hands. Definition 1 makes this precise. If the density of the margin is smooth at zero, close races split fairly; a jump means close victories are concentrated on one side."
    },
    {
      "key": "jump",
      "label": "The 2019 jump",
      "location": "Section IV · Figure 1 and Appendix Table A1",
      "title": "In 2019 the margin density jumps at zero",
      "page": 14,
      "from": 76.8,
      "to": 358.5,
      "layout": "theorem",
      "result": "f1_jump",
      "takeaway": "Close races in 2019 broke toward the BJP far more often than a fair coin allows.",
      "intro": "Figure 1a plots the density of the BJP's win margin in 2019. Just to the right of zero the density jumps sharply (p = 0.03): conditional on a race being very close, the BJP was significantly more likely to win it than to lose it. No such jump appears for the BJP in 2014 (p = 0.74) or for the INC in 2014 (p = 0.71).",
      "answer": "The raw counts agree. Among the 59 seats decided by 0.05 of vote share or less, the BJP won 41, or 69%, where a fair split would give about half; the chance of 41 or more wins in 59 fair tosses is under 0.2%. In tighter bands its win share is 74%, and the even-split null is rejected at p < 0.01 in every band (Finding 1). In 2014, 2009 and 2004 the corresponding shares were 60%, 51% and 59%, none significantly different from half. The rest of the paper asks what produced the 2019 jump."
    },
    {
      "key": "rare",
      "label": "Rarity",
      "location": "Section IV · Table 1",
      "title": "A discontinuity unseen in four decades",
      "page": 15,
      "from": 99.1,
      "to": 155.6,
      "layout": "theorem",
      "result": "f2_rare",
      "takeaway": "Measured against the density just left of zero, the 2019 jump is the largest for either major party since 1977.",
      "intro": "Raw jumps are hard to compare across elections: a year with many close races can look uneven even under fair coin flips. The paper therefore scales each jump by the density just left of zero, $\\rho(0)=\\Delta f(0)/f^-(0)$. It asks how many times higher the density is just right of zero than just left of it. Every general election since 1977 is compared on this scale.",
      "answer": "At 3.34, the 2019 BJP value is the only statistically significant discontinuity for either major party across those 12 elections (Finding 2). The next highest, the BJP in 2004, is 2.07 and insignificant. Placebo cutoffs away from zero, histogram checks and simulations without sorting all put 2019 above the 99.5th percentile; across 40 national and state elections from 1985 to 2021, the mean is 0.14 and the standard deviation 0.92.",
      "aside": {
        "after": "It asks how many times higher the density is just right of zero than just left of it",
        "ask": "What does a jump of 3.34 mean for a near-tie?",
        "toy": true,
        "body": "In the paper's lottery model, a near-tie swings against the party on the thinner side with probability $p \\approx 1/(2+\\rho)$. With $\\rho=3.34$, $p \\approx 1/5.34 \\approx 0.19$: about one near-tie in five, instead of half."
      }
    },
    {
      "key": "states",
      "label": "Which states",
      "location": "Section IV · BJP-ruled states",
      "title": "The jump lives in BJP-ruled states",
      "page": 17,
      "from": 559.8,
      "to": 638.6,
      "layout": "theorem",
      "result": "f3_states",
      "takeaway": "The 2019 discontinuity is concentrated in states the BJP governed; elsewhere close races look normal.",
      "intro": "An overall jump could mix very different states. Splitting constituencies by who governed their state in 2019, the two groups are of similar size. In states ruled by the BJP, the density of BJP win margins jumps sharply at zero; in states ruled by other parties, it barely moves.",
      "answer": "In BJP-ruled states the relative jump is 4.74 at the reference bandwidth and 8.39 at the optimal one (p = 0.04); in other states it is below 1 and insignificant (Finding 3). History cautions that this is not a fixed state trait: the same BJP-ruled states show no jump in 2014 (p = 0.73). An apparent 2004 jump in non-BJP states comes from Karnataka and Maharashtra, where the BJP won 17 of 22 seats with margins under 0.05; assembly elections from 2019 to 2023 also show no jump. Both manipulation and stronger state-level party machinery remain possible."
    },
    {
      "key": "control",
      "label": "Precise control",
      "location": "Section IV · Interpretation",
      "title": "Knowing you are behind is the key",
      "page": 16,
      "from": 453.7,
      "to": 667.9,
      "layout": "theorem",
      "result": "f4_control",
      "takeaway": "A jump at zero needs a party to know which close seats it is losing and move only those results.",
      "intro": "What kind of behavior produces a jump exactly at zero? Suppose a party could predict which seats would be close and simply add votes in all of them. Every margin would shift right, the whole curve would slide, and the density at zero would barely change (Definition 2). A jump requires something sharper: helping only the seats it expects to narrowly lose, while leaving alone the ones it expects to narrowly win.",
      "answer": "The paper calls this precise control over the win margin: knowing the outcome of a close race and adjusting it conditional on being behind [46, 91]. That describes a capability, not yet wrongdoing. It could come from manipulation - changing voter rolls, turnout or counts - or from better campaigning, such as the BJP's booth-level organization and local outreach after 2014 [47]. The next tests ask which mechanism fits.",
      "aside": {
        "after": "the density at zero would barely change (Definition 2).",
        "ask": "Why doesn't helping every close seat produce a jump?",
        "toy": false,
        "body": "If the same boost is added to every close race, the whole density slides right: the height just right of zero matches the height just left, so $\\rho(0)=0$. A jump appears only when the boost is applied selectively to seats the party would otherwise lose."
      }
    },
    {
      "key": "visits",
      "label": "Door-to-door",
      "location": "Section V · Table 2",
      "title": "No extra door-to-door campaigning",
      "page": 22,
      "from": 76.8,
      "to": 223.2,
      "layout": "theorem",
      "result": "f5_visits",
      "takeaway": "Voters in seats the BJP barely won did not report more party visits than voters in seats it barely lost.",
      "intro": "If campaigning explained the jump, the BJP should have worked harder in seats it barely won than in seats it barely lost. The 2019 National Election Survey asked over 24,000 voters in 208 constituencies whether a candidate or party worker had visited their home in the past month. It recorded visits by the BJP and by other parties, allowing the same close-election comparison just either side of zero.",
      "answer": "Reported BJP home visits show no jump: 0.03 in the full sample (SE 0.12) and 0.05 in BJP-ruled states (SE 0.30), both statistically indistinguishable from zero (Table 2). Visits by other parties also show no significant change. Nothing here suggests extra BJP doorstep campaigning in barely won seats."
    },
    {
      "key": "media",
      "label": "Rallies & Facebook",
      "location": "Section V · Appendix Tables A5 and A7",
      "title": "Social media points the wrong way",
      "page": 23,
      "from": 76.8,
      "to": 471.2,
      "layout": "theorem",
      "result": "f6_media",
      "takeaway": "Rallies show no jump, and the one positive social-media signal comes from states the BJP did not rule - the opposite of where the anomaly sits.",
      "intro": "Rallies and social media are the other visible campaign tools. In the 2019 survey, 22% of respondents attended a meeting or rally, and attendance shows no positive jump in barely won seats; it is negative in non-BJP states. On social media, only daily Facebook use significantly predicts voting for the BJP (0.035, p < 0.01; Appendix Table A6), as social-media effects have been documented in other campaigns [40, 89]. To measure campaigning by constituency, the paper estimates how much more likely daily Facebook users there were to vote for the BJP, after controls for gender, age and caste; call this premium $\\beta_p$.",
      "answer": "Used as a proxy for social-media campaigning, $\\beta_p$ does jump overall, by 0.24. But the signal comes from states the BJP did not rule: the estimate is 0.27 to 0.30 there, against a small and insignificant 0.09 in BJP-ruled states (Appendix Table A7). That is the reverse of where the win-margin jump lives. Rallies are harder to hold under opposition state governments, so social media may have filled the gap there; either way, it cannot explain an anomaly concentrated in BJP-ruled states [90]."
    },
    {
      "key": "rolls",
      "label": "Voter rolls",
      "location": "Section VI.I · Table 3",
      "title": "Voter lists grew more slowly in barely won seats",
      "page": 24,
      "from": 680.3,
      "to": 781.6,
      "layout": "theorem",
      "result": "f7_rolls",
      "takeaway": "Electorate growth from 2014 to 2019 was about five points lower in seats the BJP barely won, and the shortfall was largest where many Muslim voters lived.",
      "intro": "One way to alter an election is through the voter roll: removing names or adding them before polling day. The test asks whether growth of the electorate between 2014 and 2019 jumps at zero BJP win margin. Average growth was 0.10. If names were deleted in seats the BJP nearly lost, growth should be lower just to the right of zero; if party workers added supporters, it should be higher.",
      "answer": "Growth is lower. At the optimal bandwidth the estimate is -0.05 (SE 0.02): five points less, half the average (Table 3). The fall is concentrated where the Muslim electorate share is above the median, at -0.07 (SE 0.03, p < 0.01), against -0.02 (SE 0.03) below the median; in BJP-ruled states the high-share estimate is -0.09 (SE 0.04). The gap between high- and low-share seats is suggestive (p = 0.109), not conclusive. Nothing similar appears in 2014 or in general elections from 1991 to 2004. The pattern fits deletions of mostly Muslim voters, though new registrations cannot be ruled out."
    },
    {
      "key": "turnout",
      "label": "Turnout revisions",
      "location": "Section VI.II · Table 4",
      "title": "Large turnout revisions cluster in barely won seats",
      "page": 25,
      "from": 642.3,
      "to": 743.7,
      "layout": "theorem",
      "result": "f8_turnout",
      "takeaway": "Constituencies the BJP barely won were far more likely to have large gaps between the first turnout figures and the final counted votes.",
      "intro": "During the first four phases of 2019, covering 373 constituencies, the Election Commission first published \"final voter turnout\" figures and later replaced them with votes-counted totals, without explanation [1, 76]. Comparing the two, turnout was revised upward in 64% of these seats. The typical gap is small - a median of 358 votes - but the largest is 57,747. A \"large\" discrepancy is one above the 95th percentile, so by construction 5% of seats qualify.",
      "answer": "A large discrepancy is 26 to 28 percentage points more likely in constituencies the BJP barely won (Table 4). The jump is concentrated in BJP-ruled states (0.46 at the optimal bandwidth) and absent elsewhere (0.15, insignificant). The absolute discrepancy is noisier, 4.91 thousand votes (SE 5.16). An INC win margin shows no jump, and in every seat but one the revision is smaller than the win margin - pointing to changes at individual polling stations rather than a redrawing of the whole result [14]."
    },
    {
      "key": "observers",
      "label": "Counting observers",
      "location": "Section VI.III · Table 5",
      "title": "Pliable counting observers sent to close seats",
      "page": 28,
      "from": 462.0,
      "to": 676.1,
      "layout": "theorem",
      "result": "f9_observers",
      "takeaway": "Barely won seats were assigned more counting observers from the state civil service, who are appointed by state governments and seen as more pliable.",
      "intro": "Counting is a moment when local results can be altered. Counting observers are civil servants posted outside their home state. About 35% come from the State Civil Service (SCS), appointed by state governments and considered more pliable than centrally appointed Indian Administrative Service officers; the Election Commission assigns observers centrally [43]. Half of constituencies had at least one SCS observer. If observers were used to help in close races, the SCS share should jump in seats the BJP barely won.",
      "answer": "It does: the SCS share jumps by 0.24 (SE 0.14) at zero, significant at 10%, and by 0.33 (SE 0.18) in BJP-ruled states (Table 5). Within BJP-ruled states, the share of SCS observers drawn from those states rises by 0.27 (SE 0.16). The assignment fits outcomes too: in seats the BJP won, more SCS observers go with larger turnout discrepancies; in seats it lost, the link is negative (significant at 10%, Appendix Table A11). Assignment alone does not explain the jump, but it fits it where the BJP governed [70, 80]."
    },
    {
      "key": "muslim",
      "label": "Muslim share",
      "location": "Section VI.IV · Table 6",
      "title": "In barely won seats, the BJP surged where many Muslims live",
      "page": 32,
      "from": 76.5,
      "to": 223.2,
      "layout": "theorem",
      "result": "f10_muslim",
      "takeaway": "In seats the BJP barely won, polling stations in high-Muslim areas show a relative BJP surge and unusually extreme vote shares - the opposite of what door-to-door campaigning predicts.",
      "intro": "Would manipulation or campaigning help the BJP more where many Muslims live? Its support among Muslims stayed at 8% in 2014 and 2019 [90], and its workers were less likely to visit Muslim homes (Appendix Table A12), so a campaign surge should be weaker in high-Muslim areas; manipulation predicts the opposite. The paper maps over 850,000 polling stations to 3,098 assembly constituencies and estimates each one's Muslim share from a 3% voter sample using name-based prediction (97% accurate) [21].",
      "answer": "Where the BJP lost, a higher Muslim share predicts much less support; where it barely won, the penalty weakens or disappears. The interactions are positive and significant (Table 6), opposite the negative sign campaigning would produce. That pattern fits manipulation.",
      "aside": {
        "after": "That pattern fits manipulation.",
        "ask": "What would extra campaigning look like in Table 6?",
        "toy": false,
        "body": "If the BJP's campaign won extra votes where it worked hardest, and it worked hardest where many Muslims lived, then within barely won seats high-Muslim areas would show a larger gap in BJP votes than within barely lost seats - a negative interaction. The estimates are positive: the usual Muslim-share penalty is smaller in seats the BJP narrowly won."
      }
    },
    {
      "key": "forensics",
      "label": "Polling-station forensics",
      "location": "Appendix A · Figures A1 and A13",
      "title": "Extreme vote shares and odd digits at big stations",
      "page": 39,
      "from": 229.8,
      "to": 380.4,
      "layout": "stack",
      "takeaway": "In close seats the BJP won, the largest polling stations show unusually lopsided BJP shares and vote counts whose digits depart from Benford's law.",
      "intro": "The paper also looks inside individual polling stations. Call a station \"high\" if the BJP vote share there is above the 95th percentile of all stations; such stations average 90% for the BJP. In BJP-ruled states and close constituencies, stations with fewer than 800 voters look the same whether the BJP won or lost, with few high-BJP stations. Above 800 voters the paths split: in seats the BJP won, the chance a station is high rises to about 0.2; in seats it lost, it stays near 0.05. Nothing like this happens in non-BJP-ruled states (Figure A13a).",
      "answer": "The digits point the same way. Naturally occurring vote counts tend to follow Benford's law, and each station's second digits can be compared with it using a Euclidean distance [8, 41]. In seats the BJP lost, that distance falls as stations get larger. In seats it won, it falls at first but rises again above 800 voters - the same high-turnout stations with extreme BJP shares; in non-BJP states both curves fall. In Uttar Pradesh, a shape test flags 0.13% of booths overall and 0.19% in close BJP-won seats, far below the 0.94-0.97% flagged in Russia's 2011-12 election [79], while a kurtosis measure is 30.8 against a typical 5 or less [54]. The paper warns that a Benford deviation is not proof of fraud and can occur honestly [83, 66]. Campaigns could also target large stations; still, the two patterns together favor manipulation.",
      "aside": {
        "after": "can occur honestly [83, 66].",
        "ask": "Why can honest counts look strange in the second digit?",
        "toy": false,
        "body": "Benford's law is not a law of elections. Genuine counts can depart from it for innocent reasons such as the number of candidates, district size or rounding. The paper therefore checks whether departures line up with turnout and close races instead of flagging single constituencies [83, 66]."
      }
    },
    {
      "key": "scope",
      "label": "What it changes",
      "location": "Section VII · Conclusion",
      "title": "Enough to matter, not enough to change the winner",
      "page": 33,
      "from": 76.8,
      "to": 313.4,
      "layout": "finale",
      "result": "f11_excess",
      "takeaway": "The tests fit manipulation but do not prove it; the excess wins are too few to change the 2019 result, yet even a few would show a worrying capability.",
      "intro": "How much does this matter for who governs? The paper is careful: these are patterns consistent with manipulation, not proof of fraud in any seat, nor of widespread tampering. Appendix Table A15 counts the \"excess\" BJP wins in close seats - the number beyond a fair split - under different cutoffs for closeness.",
      "answer": "Depending on the cutoff there are 9 to 18 extra wins; among the 59 seats within 0.05, 41 wins imply about 11 more than an even split. The BJP won 301 seats, 31 more than the 272 needed for a majority, so even if every excess win came from manipulation the government would have been unchanged - as Kennedy would have won in 1960 without Illinois [48]. The point is not the national tally but the capability: even one stolen seat would show that incumbent manipulation is possible in a country whose Election Commission was long seen as an exception [84]. The paper links this to falling trust in the Commission and reports of similar irregularities in 2024 [78, 86, 67]."
    }
  ],
  "results": [
    {
      "id": "d_margin",
      "label": "Definition 1",
      "name": "Win margin",
      "page": 13,
      "from": 117.3,
      "to": 154.4,
      "formal": "For party $A$ in a constituency:\n@ \\mathrm{margin}_A = \\text{vote share of } A - \\text{vote share of the winner} \\quad \\text{if } A \\text{ lost},\n@ \\mathrm{margin}_A = \\text{vote share of } A - \\text{vote share of the runner-up} \\quad \\text{if } A \\text{ won}.\nIt is negative when $A$ lost and positive when $A$ won.",
      "plain": "How close party A came to winning: its vote-share gap to the winner if it lost, or to the runner-up if it won. Negative left of zero, positive right of it."
    },
    {
      "id": "f1_jump",
      "label": "Finding 1",
      "name": "2019 jump at zero",
      "page": 14,
      "from": 76.8,
      "to": 358.5,
      "formal": "In 2019 the density of the BJP win margin jumps discontinuously at zero: estimate $1.424$, robust SE $0.65$, $p=0.03$. Among the 59 seats decided by $0.05$ or less, the BJP won 41 (69%); in narrower bands its win share is 74%. No jump appears for the BJP in 2014 ($p=0.74$) or for the INC in 2014 ($p=0.71$).",
      "plain": "When the race was nearly tied in 2019, the BJP won far more often than it lost; earlier elections look like fair coin flips."
    },
    {
      "id": "f2_rare",
      "label": "Finding 2",
      "name": "Largest since 1977",
      "page": 15,
      "from": 99.1,
      "to": 155.6,
      "formal": "Let $f^-(0)$ and $f^+(0)$ be the density of the win margin just left and right of zero. The relative jump is $\\rho(0)=(f^+(0)-f^-(0))/f^-(0)$. For the BJP in 2019, $\\rho(0)=3.343$ ($p=0.03$): the density just right of zero is $4.34$ times the left height. This is the largest value since 1977 and the only significant discontinuity for either major party; the next largest is $2.066$ for the BJP in 2004.",
      "plain": "Measured against the density just left of zero, the 2019 jump is more than three times the left-hand height - unlike any national election since 1977."
    },
    {
      "id": "f3_states",
      "label": "Finding 3",
      "name": "Jump in BJP-ruled states",
      "page": 17,
      "from": 559.8,
      "to": 638.6,
      "formal": "In 2019 the jump at zero appears in states governed by the BJP ($p=0.04$; relative jump $4.74$ at bandwidth $0.16$ and $8.39$ at the optimal bandwidth) but not in states governed by other parties ($p=0.63$). The same BJP-ruled states show no jump in 2014 ($p=0.73$).",
      "plain": "States the BJP governed drove the 2019 anomaly; the same states looked normal in earlier elections."
    },
    {
      "id": "f4_control",
      "label": "Definition 2",
      "name": "Precise control",
      "page": 16,
      "from": 453.7,
      "to": 622.8,
      "formal": "Precise control means the incumbent party can tell whether it is ahead or behind in a close constituency and can change its win margin accordingly. Boosting every seat expected to be close moves the whole distribution and leaves no jump at zero; only acting on seats it would narrowly lose produces one.",
      "plain": "To produce a jump at zero, a party must know both that a race is close and which side of zero it is on - for example, by moving only the races it would otherwise narrowly lose."
    },
    {
      "id": "f5_visits",
      "label": "Table 2",
      "name": "No extra home visits",
      "page": 22,
      "from": 76.8,
      "to": 223.2,
      "formal": "In the 2019 National Election Survey (over 24,000 voters in 208 constituencies), the probability of a reported BJP door-to-door visit does not jump at zero BJP win margin: $0.03$ (SE $0.12$) in the full sample and $0.05$ (SE $0.30$) in BJP-ruled states. For other parties the estimates are $0.00$ (SE $0.18$) and $0.34$ (SE $0.26$). None is significant.",
      "plain": "Voters in seats the BJP barely won did not report more doorstep visits by BJP workers than voters in seats it barely lost."
    },
    {
      "id": "f6_media",
      "label": "Appendix Table A7",
      "name": "Social media mismatch",
      "page": 23,
      "from": 76.8,
      "to": 471.2,
      "formal": "Rally attendance shows no positive jump at zero BJP win margin (Appendix Table A5). Using each constituency's estimated Facebook vote premium $\\beta_p$ as a proxy for social-media campaigning, the jump is $0.24$ overall, but only $0.09$ (insignificant) in BJP-ruled states and $0.27$ to $0.30$ in non-BJP-ruled states (Appendix Table A7).",
      "plain": "Social-media intensity rose slightly in barely won seats overall, but the rise came from states the BJP did not rule - not from where the anomaly is."
    },
    {
      "id": "f7_rolls",
      "label": "Table 3",
      "name": "Slower voter-list growth",
      "page": 24,
      "from": 680.3,
      "to": 781.6,
      "formal": "Let $G_p$ be the growth rate of the electorate between 2014 and 2019; it averages $0.10$. At zero BJP win margin, growth falls by $0.05$ (SE $0.02$, $p<0.05$): five points less growth in seats the BJP barely won than in seats it barely lost. Where the Muslim electorate share was above the median the fall is $0.07$ (SE $0.03$); below the median it is $0.02$ (SE $0.03$).",
      "plain": "Voter lists grew more slowly in seats the BJP barely won than in seats it barely lost, and the shortfall was largest where the Muslim electorate share was high."
    },
    {
      "id": "f8_turnout",
      "label": "Table 4",
      "name": "Turnout revisions jump",
      "page": 26,
      "from": 350.1,
      "to": 676.9,
      "formal": "The probability that a constituency in the first four phases of 2019 has a \"large\" gap between its initial EVM turnout figure and the later vote count - above the 95th percentile - is $26$ to $28$ percentage points higher just to the right of zero ($0.28$, SE $0.13$ at bandwidth $0.16$; $0.26$, SE $0.11$ optimal). In BJP-ruled states the optimal estimate is $0.46$ (SE $0.23$).",
      "plain": "Seats the BJP barely won were much more likely to have big revisions between the announced turnout and the final counted votes."
    },
    {
      "id": "f9_observers",
      "label": "Table 5",
      "name": "Pliable observers",
      "page": 28,
      "from": 462.0,
      "to": 676.1,
      "formal": "Counting observers are civil servants posted outside their home states. Just above zero BJP win margin, constituencies receive a larger share of observers from the State Civil Service, who are appointed by state governments and considered easier to influence: the share rises by $0.24$ (SE $0.14$) overall and $0.33$ (SE $0.18$) in BJP-ruled states. The share of SCS observers from BJP-ruled states rises by $0.27$ (SE $0.16$) there.",
      "plain": "Barely won seats got more counting observers from the state civil service, and those observers are linked to larger turnout revisions where the BJP won."
    },
    {
      "id": "f10_muslim",
      "label": "Table 6",
      "name": "Discrimination in returns",
      "page": 32,
      "from": 76.5,
      "to": 223.2,
      "formal": "With constituency fixed effects and bandwidth $0.16$, let $W_p$ flag a BJP win, $m_p$ its win margin, $M_{ap}$ the Muslim share of assembly constituency $a$, and $Y_{jap}$ the polling-station outcome:\n@ Y_{jap} = \\phi_p + \\gamma W_p M_{ap} + \\delta M_{ap} + \\beta_1 m_p M_{ap} + \\beta_2 W_p m_p M_{ap} + \\epsilon_{jap}.\nIn all states, $(\\delta,\\gamma)$ are $(-0.745,+0.327)$ for BJP vote share, $(-1.811,+0.818)$ for relative share, and $(-0.194,+0.199)$ for a high-share dummy; campaigning predicts $\\gamma<0$, manipulation $\\gamma>0$.",
      "plain": "Where the BJP lost, higher Muslim share predicts lower BJP support. In seats it barely won, that negative relationship weakens or disappears, with more extreme pro-BJP results in high-Muslim areas."
    },
    {
      "id": "f11_excess",
      "label": "Appendix Table A15",
      "name": "Nine to eighteen extra wins",
      "page": 33,
      "from": 121.9,
      "to": 223.2,
      "formal": "Depending on how close a race counts as close, the BJP has about $9$ to $18$ \"excess\" victories beyond a fair coin - for example, 11 among the 59 seats within $0.05$. That is smaller than the 31-seat margin by which its 301 seats exceeded the 272 needed for a majority, so government formation would have been unchanged.",
      "plain": "Even if every excess close-seat win were attributed to manipulation, the count is too small to have altered who formed the 2019 government - but it shows the capability exists."
    }
  ],
  "definitions": {
    "McCrary test|McCrary density test": "A test for a discontinuous jump in the density of a running variable, here the win margin, at zero.",
    "win margin": "Vote-share gap to the winner if the party lost, or to the runner-up if it won; negative left of zero and positive right of it.",
    "density discontinuity": "A jump in the probability density of a variable at a threshold, as revealed by comparing the two sides of zero.",
    "relative density discontinuity": "The jump in density at zero divided by the density height just to the left of zero.",
    "precise control": "An incumbent's ability to predict whether it is ahead or behind in close constituencies and adjust its win margin accordingly.",
    "regression discontinuity|regression discontinuity design|RDD": "A design comparing outcomes just above and just below a cutoff, here zero win margin.",
    "Bharatiya Janata Party|BJP": "India's ruling party in 2019, a major national party.",
    "Indian National Congress|INC": "India's other major national party, the incumbent in 2014.",
    "National Election Survey|NES": "A post-poll survey conducted by the Centre for the Study of Developing Societies after each Indian general election.",
    "electronic voting machine|EVM": "The machine used to cast and count votes in Indian elections.",
    "State Civil Service|SCS": "State-level civil-service cadre whose officers are appointed by state governments and may be more pliable than IAS officers.",
    "Indian Administrative Service|IAS": "Central elite civil-service cadre whose officers are appointed by the central government.",
    "Muslim electorate share|Muslim share": "The share of registered voters in an assembly or parliamentary constituency predicted to be Muslim from voter names.",
    "polling station": "The local booth where voters cast ballots; the most disaggregated unit of Indian election data.",
    "Assembly Constituency|AC": "A state-legislature constituency nested inside a parliamentary constituency.",
    "Parliamentary Constituency|PC": "A national-election constituency electing one member of the Lok Sabha.",
    "Benford's law": "A predicted distribution of leading or second digits in naturally occurring numbers, used in forensic tests for manipulation.",
    "counting observer": "A civil servant assigned to observe vote counting in a constituency outside the home and office state."
  },
  "symbols": {
    "rho": "Relative density discontinuity at zero, rho(0) = Delta f(0)/f^-(0).",
    "gamma": "Coefficient on BJP won times Muslim electorate share in the polling-station specification.",
    "delta": "Coefficient on Muslim electorate share in seats the BJP lost.",
    "phi": "Constituency fixed effect in the polling-station specification."
  },
  "references": [
    {
      "a": "Agarwal, P",
      "t": "EVM vote count mismatch in 370+ seats and EC refuses to explain",
      "v": "The Quint 31 May, 2019, https://www.thequint.com/news/india/lok-sabha-election-results-2019-mismatch-in-votes-polled-and-counted-in-evm-on-multiple-seats",
      "role": "Reports EVM vote-count mismatches in 2019; source of the turnout discrepancy analysis."
    },
    {
      "a": "Arriola, L. R., J. Devaro, and A. Meng",
      "t": "Democratic subversion: Elite cooptation and opposition fragmentation",
      "v": "American Political Science Review 115(4), 1358–1372, 2021",
      "role": "On opposition fragmentation and democratic subversion; background on backsliding."
    },
    {
      "a": "Asunka, J., S. Brierley, M. Golden, E. Kramon, and G. Ofosu",
      "t": "Electoral fraud or violence: The effect of observers on party manipulation strategies",
      "v": "British Journal of Political Science 49(1), 129–151, 2019",
      "role": "Field evidence that observers can curb manipulation; background on election monitoring."
    },
    {
      "a": "Balasubramaniam, V., A. Y. Bhatiya, and S. Das",
      "t": "Synchronized elections strengthen party salience: Evidence from a decentralized democracy",
      "v": "Journal of Comparative Economics, 2025",
      "role": "Uses NES 2019 data; survey source for the campaigning questions."
    },
    {
      "a": "Banerjee, A., A. Gethin, and T. Piketty",
      "t": "Growing cleavages in India?",
      "v": "Economic & Political Weekly 54(11), 35, 2019",
      "role": "Uses NES 2019 data; survey source on Indian electoral cleavages."
    },
    {
      "a": "Banerjee, M",
      "t": "Vote",
      "v": "South Asia: Journal of South Asian Studies 40(2), 410–412, 2017",
      "role": "Background on Indian electoral campaigns."
    },
    {
      "a": "Beber, B. and A. Scacco",
      "t": "What the numbers say: A digit-based test for election fraud",
      "v": "Political Analysis 20(2), 211–234, 2012",
      "role": "Digit-based election-forensics test; background for polling-station audits."
    },
    {
      "a": "Benford, F",
      "t": "The law of anomalous numbers",
      "v": "Proceedings of the American philosophical society, 551–572, 1938",
      "role": "Origin of Benford's law for second-digit tests."
    },
    {
      "a": "Bhalotra, S., I. Clots-Figueras, G. Cassan, and L. Iyer",
      "t": "Religion, politician identity and development outcomes: Evidence from India",
      "v": "Journal of Economic Behavior & Organization 104, 4–17, 2014",
      "role": "Close-election regression discontinuity in India; methodological precedent."
    },
    {
      "a": "Bhalotra, S., I. Clots-Figueras, L. Iyer, and J. Vecci",
      "t": "Leader identity and coordination",
      "v": "The Review of Economics and Statistics, 1–50, 2021",
      "role": "Background on leader identity and coordination in India."
    },
    {
      "a": "Bharti, N. K. and S. Roy",
      "t": "The early origins of judicial stringency in bail dECIsions: Evidence from early childhood exposure to Hindu-Muslim riots in India",
      "v": "Journal of Public Economics 221, 104846, 2023",
      "role": "Background on Hindu-Muslim divisions in India."
    },
    {
      "a": "Bhogale, S., S. Hangal, F. R. Jensenius, M. Kumar, C. Narayan, B. U. Nissa, and G. Verniers",
      "t": "TCPD-IED: TCPD Indian Elections Data v1",
      "v": "Trivedi Centre for Political Data, Ashoka University, 2019",
      "role": "Source of constituency election returns (TCPD Indian Elections Data)."
    },
    {
      "a": "Braley, A., G. S. Lenz, D. Adjodah, H. Rahnama, and A. Pentland",
      "t": "The subversion dilemma: Why voters who cherish democracy participate in democratic backsliding",
      "v": "Aletheia, 2022",
      "role": "Survey evidence on support for democracy during backsliding; background."
    },
    {
      "a": "Callen, M. and J. D. Long",
      "t": "Institutional corruption and election fraud: Evidence from a field experiment in Afghanistan",
      "v": "American Economic Review 105(1), 354–81, 2015",
      "role": "Field experiment on election fraud and observers in Afghanistan; background."
    },
    {
      "a": "Calonico, S., M. D. Cattaneo, and R. Titiunik",
      "t": "Robust nonparametric confidence intervals for regression-discontinuity designs",
      "v": "Econometrica 82(6), 2295–2326, 2014",
      "role": "Source of robust RD confidence intervals and bandwidths used throughout."
    },
    {
      "a": "Cantoni, E. and V. Pons",
      "t": "Strict ID laws don’t stop voters: Evidence from a US nationwide panel, 2008–2018",
      "v": "Quarterly Journal of Economics, 2020",
      "role": "Background on strict voter ID laws and turnout."
    },
    {
      "a": "Cantú, F",
      "t": "The fingerprints of fraud: Evidence from Mexico’s 1988 presidential election",
      "v": "American Political Science Review 113(3), 710–726, 2019",
      "role": "Election forensics on Mexico's 1988 presidential election; background."
    },
    {
      "a": "Cattaneo, M. D., N. Idrobo, and R. Titiunik",
      "t": "A practical introduction to regression discontinuity designs: Foundations",
      "v": "Cambridge University Press, 2019",
      "role": "Practical introduction to regression discontinuity designs; methodological reference."
    },
    {
      "a": "Cattaneo, M. D., M. Jansson, and X. Ma",
      "t": "Simple local polynomial density estimators",
      "v": "Journal of the American Statistical Association 115(531), 1449–1455, 2020",
      "role": "Source of the local polynomial density estimator used for the McCrary tests."
    },
    {
      "a": "Caughey, D. and J. S. Sekhon",
      "t": "Elections and the regression discontinuity design: Lessons from close US House races, 1942–2008",
      "v": "Political Analysis 19(4), 385–408, 2011",
      "role": "Evidence of close-election sorting in US House races; comparative precedent."
    },
    {
      "a": "Chaturvedi, R. and S. Chaturvedi",
      "t": "It’s all in the name: A character-based approach to infer religion",
      "v": "Political Analysis, 1–16, 2023",
      "role": "Provides the name-based religion prediction (97% accuracy) used to measure Muslim electorate share."
    },
    {
      "a": "Chauchard, S",
      "t": "What Costs So Much in Indian Elections?: Intuitions from Recent Electoral Campaigns in Mumbai",
      "v": "In Costs of Democracy: Political Finance in India. Oxford University Press, 2018",
      "role": "Background on physical campaigning and election expenses in urban India."
    },
    {
      "a": "Christensen, R. and T. J. Schultz",
      "t": "Identifying election fraud using orphan and low propensity voters",
      "v": "American Politics Research 42(2), 311–337, 2014",
      "role": "Election forensics using low-propensity voters; background."
    },
    {
      "a": "Christenson, D. P. and D. L. Kriner",
      "t": "Does public opinion constrain presidential unilateralism?",
      "v": "American Political Science Review 113(4), 1071–1077, 2019",
      "role": "Background on public opinion and presidential unilateralism."
    },
    {
      "a": "Clots-Figueras, I",
      "t": "Are female leaders good for education? evidence from India",
      "v": "American Economic Journal: Applied Economics 4(1), 212–244, 2012",
      "role": "Close-election RD in India on female leaders; methodological precedent."
    },
    {
      "a": "V-Dem Institute",
      "t": "Autocratization Surges – Resistance Grows",
      "v": "V-Dem Institute, 2020",
      "role": "V-Dem Democracy Report documenting global democratic decline; context."
    },
    {
      "a": "V-Dem Institute",
      "t": "Autocratization Turns Viral",
      "v": "V-Dem Institute, 2021",
      "role": "V-Dem Democracy Report on India's downgrade; context."
    },
    {
      "a": "Diekmann, A",
      "t": "Not the first digit! using Benford’s law to detect fraudulent scientific data",
      "v": "Journal of Applied Statistics 34(3), 321–329, 2007",
      "role": "Benford's law for detecting fraudulent data; background on digit tests."
    },
    {
      "a": "Eggers, A. C., A. Fowler, J. Hainmueller, A. B. Hall, and J. M. Snyder Jr",
      "t": "On the validity of the regression discontinuity design for estimating electoral effects: New evidence from over 40,000 close races",
      "v": "American Journal of Political Science 59(1), 259–274, 2015",
      "role": "Cross-country tests of RD validity in close races; prior evidence of no sorting."
    },
    {
      "a": "Eggers, A. C., R. Freier, V. Grembi, and T. Nannicini",
      "t": "Regression discontinuity designs based on population thresholds: Pitfalls and solutions",
      "v": "American Journal of Political Science 62(1), 210–229, 2018",
      "role": "RD pitfalls around population thresholds; methodological background."
    },
    {
      "a": "Enikolopov, R., V. Korovkin, M. Petrova, K. Sonin, and A. Zakharov",
      "t": "Field experiment estimate of electoral fraud in Russian parliamentary elections",
      "v": "Proceedings of the National Academy of Sciences 110(2), 448–452, 2013",
      "role": "Field experiment estimating electoral fraud in Russian elections; comparative benchmark."
    },
    {
      "a": "Escobari, D. and G. A. Hoover",
      "t": "Evo Morales and Electoral Fraud in Bolivia: A Natural Experiment and Discontinuity Evidence",
      "v": "Available at SSRN 3492928, 2020",
      "role": "Evidence on fraud in Bolivia's 2019 election; context on disputed elections."
    },
    {
      "a": "Fishkin, J., A. Siu, L. Diamond, and N. Bradburn",
      "t": "Is deliberation an antidote to extreme partisan polarization? reflections on “America in one room”",
      "v": "American Political Science Review 115(4), 1464–1481, 2021",
      "role": "Deliberation and partisan polarization; background on democratic attitudes."
    },
    {
      "a": "Foa, R. S. and Y. Mounk",
      "t": "The danger of deconsolidation: The democratic disconnect",
      "v": "Journal of Democracy 27(3), 5–17, 2016",
      "role": "On democratic deconsolidation and eroding trust; context."
    },
    {
      "a": "Foa, R. S. and Y. Mounk",
      "t": "The end of the consolidation paradigm",
      "v": "Journal of Democracy, 2017a",
      "role": "On the end of the democratic consolidation paradigm; context."
    },
    {
      "a": "Foa, R. S. and Y. Mounk",
      "t": "The signs of deconsolidation",
      "v": "Journal of Democracy 28(1), 5–15, 2017b",
      "role": "On signs of democratic deconsolidation; context."
    },
    {
      "a": "Fukumoto, K. and Y. Horiuchi",
      "t": "Making outsiders’ votes count: Detecting electoral fraud through a natural experiment",
      "v": "American Political Science Review 105(3), 586–603, 2011",
      "role": "Natural-experiment detection of electoral fraud; background."
    },
    {
      "a": "Graham, M. H. and M. W. Svolik",
      "t": "Democracy in America? partisanship, polarization, and the robustness of support for democracy in the United States",
      "v": "American Political Science Review 114(2), 392–409, 2020",
      "role": "Support for democracy in polarized America; background."
    },
    {
      "a": "Grembi, V., T. Nannicini, and U. Troiano",
      "t": "Do fiscal rules matter?",
      "v": "American Economic Journal: Applied Economics, 1–30, 2016",
      "role": "Source of the difference-in-discontinuity design used in the polling-station test."
    },
    {
      "a": "Guess, A. M., N. Malhotra, J. Pan, P. Barberá, H. Allcott, T. Brown, A. Crespo-Tenorio, D. Dimmery, D. Freelon, M. Gentzkow, et al",
      "t": "How do social media feed algorithms affect attitudes and behavior in an election campaign?",
      "v": "Science 381(6656), 398–404, 2023",
      "role": "Evidence on social-media effects in election campaigns; cited in the social media section."
    },
    {
      "a": "Hill, T. P. et al",
      "t": "A statistical derivation of the significant-digit law",
      "v": "Statistical Science 10(4), 354–363, 1995",
      "role": "Derivation of Benford's significant-digit law."
    },
    {
      "a": "Hintson, J. and M. Vaishnav",
      "t": "Who rallies around the flag? nationalist parties, national security, and the 2019 Indian election",
      "v": "American Journal of Political Science, 2021",
      "role": "Background on the 2019 Indian election and minority politics."
    },
    {
      "a": "Iyer, L. and A. Mani",
      "t": "Traveling agents: political change and bureaucratic turnover in India",
      "v": "Review of Economics and Statistics 94(3), 723–739, 2012",
      "role": "Cited for the difference between SCS and IAS officers and their political pliability."
    },
    {
      "a": "Iyer, L. and M. Reddy",
      "t": "Redrawing the Lines: Did Political Incumbents Influence Electoral Redistricting in the World’s Largest Democracy?",
      "v": "Harvard Business School, 2013",
      "role": "Background on incumbent influence over redistricting in India."
    },
    {
      "a": "James, T. S. and A. Clark",
      "t": "Electoral integrity, voter fraud and voter ID in polling stations: lessons from English local elections",
      "v": "Policy Studies 41(2-3), 190–209, 2020",
      "role": "Background on electoral integrity and polling stations."
    },
    {
      "a": "Jeong, D. and A. Shenoy",
      "t": "Can the Party in Power Systematically Win a Majority in Close Legislative Elections? Evidence from US State Assemblies.",
      "v": "Journal of Politics (forthcoming), 2020",
      "role": "Documents precise control by incumbent parties via campaigning in US state legislatures; benchmark for the campaigning hypothesis."
    },
    {
      "a": "Jha, P",
      "t": "How the BJP Wins: Inside India’s Greatest Election Machine",
      "v": "Juggernaut Books, 2017",
      "role": "On the BJP's booth-level election machine; basis for the campaigning hypothesis."
    },
    {
      "a": "Kallina, E. F",
      "t": "Was the 1960 Presidential Election Stolen? The Case of Illinois.",
      "v": "Presidential Studies Quarterly, 113–118, 1985",
      "role": "Case study of Illinois in the 1960 presidential election; comparison for the scope of manipulation."
    },
    {
      "a": "Kapur, D., P. B. Mehta, and M. Vaishnav",
      "t": "Rethinking Public Institutions in India.",
      "v": "Oxford University Press, 2018",
      "role": "Book on Indian public institutions; background."
    },
    {
      "a": "Kawai, K. and J. Nakabayashi",
      "t": "Detecting large-scale collusion in procurement auctions",
      "v": "Journal of Political Economy 130(5), 1364–1411, 2022",
      "role": "Auction-collusion detection; background on forensic tests."
    },
    {
      "a": "Kennedy, J. B",
      "t": "“Do This! Do That!” and Nothing Will Happen: Executive Orders and Bureaucratic Responsiveness.",
      "v": "American Politics Research 43(1), 59–82, 2015",
      "role": "Background on bureaucratic responsiveness."
    },
    {
      "a": "Khosla, M. and M. Vaishnav",
      "t": "India@75: Religion and Citizenship in India.",
      "v": "2022",
      "role": "Background on religion and citizenship in India."
    },
    {
      "a": "Kjelsrud, A., K. O. Moene, and L. Vandewalle",
      "t": "The political competition over life and death: Evidence from infant mortality in India",
      "v": "Technical report, Graduate Institute of International and Development Studies Working Paper, 2020",
      "role": "Background on political competition and infant mortality in India."
    },
    {
      "a": "Klimek, P., Y. Yegorov, R. Hanel, and S. Thurner",
      "t": "Statistical detection of systematic election irregularities",
      "v": "Proceedings of the National Academy of Sciences 109(41), 16469–16473, 2012",
      "role": "Kurtosis test for systematic election irregularities; source of the vote-share shape comparison."
    },
    {
      "a": "Knutsen, C. H., K. L. Marquardt, B. Seim, M. Coppedge, A. B. Edgell, J. Medzihorsky, D. Pemstein, J. Teorell, J. Gerring, and S. I. Lindberg",
      "t": "Conceptual and measurement issues in assessing democratic backsliding",
      "v": "PS: Political Science & Politics, 1–16, 2023",
      "role": "Challenges democratic backsliding indices; cited in the debate framing."
    },
    {
      "a": "Lee, D. S. and T. Lemieux",
      "t": "Regression discontinuity designs in economics",
      "v": "Journal of Economic Literature 48(2), 281–355, 2010",
      "role": "Distinguishes precise from imprecise control in RD; conceptual basis for precise control."
    },
    {
      "a": "Lehne, J",
      "t": "Incumbents, minorities and voter purges: Evidence from 120 million voters’ registrations in India",
      "v": "Unpublished Manuscript, 2022",
      "role": "On incumbents and voter purges in India; related evidence on registration."
    },
    {
      "a": "Little, A. and A. Meng",
      "t": "Subjective and objective measurement of democratic backsliding",
      "v": "Available at SSRN 4327307, 2023",
      "role": "Argues expert backsliding measures are biased; part of the debate framing."
    },
    {
      "a": "Mahadevan, M",
      "t": "The price of power: Costs of political corruption in Indian electricity",
      "v": "American Economic Review 114(10), 3314–3344, 2024",
      "role": "Recent use of the McCrary test in political economy; precedent."
    },
    {
      "a": "Malhotra, A",
      "t": "Allegations of mass voter exclusion cast shadow on India election",
      "v": "Al Jazeera 30 April, 2019, https://www.aljazeera.com/news/2019/4/30/allegations-of-mass-voter-exclusion-cast-shadow-on-india-election",
      "role": "Reports allegations of mass voter exclusion in India; empirical context."
    },
    {
      "a": "Manheim, L. M. and E. G. Porter",
      "t": "The elephant in the room: Intentional voter suppression",
      "v": "The Supreme Court Review 2018(1), 213–255, 2019",
      "role": "Background on intentional voter suppression."
    },
    {
      "a": "Martinelli, A",
      "t": "Populism and the crisis of representative democracy",
      "v": "Populism on the Rise: Democracies Under Challenge, 13–32, 2016",
      "role": "Background on populism and representative democracy."
    },
    {
      "a": "McCrary, J",
      "t": "Manipulation of the running variable in the regression discontinuity design: A density test",
      "v": "Journal of Econometrics 142(2), 698–714, 2008",
      "role": "Original density-test paper; primary method for the win-margin discontinuity test."
    },
    {
      "a": "Mebane, W. R",
      "t": "Election forensics: Outlier and digit tests in America and Russia",
      "v": "In American Electoral Process conference, Center for the Study of Democratic Politics, Princeton University. Citeseer, 2008a",
      "role": "Election forensics digit tests in America and Russia; background on Benford tests."
    },
    {
      "a": "Mebane, W. R",
      "t": "Election forensics: The second-digit Benford’s law test and recent American presidential elections",
      "v": "Election fraud: detecting and deterring electoral manipulation, 162–181, 2008b",
      "role": "Second-digit Benford tests in US presidential elections; background."
    },
    {
      "a": "Mebane, W. R",
      "t": "Comment on “Benford’s law and the detection of election fraud”",
      "v": "Political Analysis 19(3), 269–272, 2011",
      "role": "Cautions that Benford deviations alone do not establish fraud; motivates the polling-station-level test."
    },
    {
      "a": "Mittal, S",
      "t": "In 3 Lok Sabha seats swung by BJP, many wrong voter deletions, violations of EC norms",
      "v": "Newslaundry 19 December, 2024, https://www.newslaundry.com/2024/12/19/exclusive-in-3-lok-sabha-seats-swung-by-bjp-many-wrong-voter-deletions-violations-of-ec-norms-2",
      "role": "Reports voter-deletion allegations in seats swung by the BJP in 2024; recent context."
    },
    {
      "a": "Naqvi, S",
      "t": "The vanished minority voter",
      "v": "Deccan Herald, February 14, 2022",
      "role": "Reports missing minority voters; empirical context."
    },
    {
      "a": "Nath, A., D. Mookherjee, et al",
      "t": "Resource transfers to local governments: Political manipulation and voting patterns in West Bengal",
      "v": "In 2017 Meeting Papers, Number 1266. Society for Economic Dynamics",
      "role": "Background on political manipulation of local government transfers in West Bengal."
    },
    {
      "a": "Neggers, Y",
      "t": "Enfranchising your own? experimental evidence on bureaucrat diversity and election bias in India",
      "v": "American Economic Review 108(6), 1288–1321, 2018",
      "role": "Evidence on bureaucrat diversity and election bias in India; background on observer institutions."
    },
    {
      "a": "Nellis, G., M. Weaver, and S. Rosenzweig",
      "t": "Do parties matter for ethnic violence? evidence from India",
      "v": "Quarterly Journal of Political Science 11(3), 249–277, 2016",
      "role": "Uses McCrary-type tests in Indian politics; precedent."
    },
    {
      "a": "Nigrini, M. J",
      "t": "Benford’s Law: Applications for forensic accounting, auditing, and fraud detection, Volume 586",
      "v": "John Wiley & Sons, 2012",
      "role": "Reference on Benford's law in forensic accounting."
    },
    {
      "a": "Onapajo, H. and U. O. Uzodike",
      "t": "Rigging through the courts: The judiciary and electoral fraud in Nigeria",
      "v": "Journal of African Elections 13(2), 137–168, 2014",
      "role": "Background on judicial involvement in Nigerian electoral fraud."
    },
    {
      "a": "Purkayastha, P. and B. Sinha",
      "t": "There is no ghost in the Indian EVM",
      "v": "Indian Policy Forum, 2019",
      "role": "Argues India's EVMs cannot be rigged; context on the EVM controversy."
    },
    {
      "a": "Raimi, R. A",
      "t": "The first digit problem",
      "v": "The American Mathematical Monthly 83(7), 521–538, 1976",
      "role": "Early paper on the first-digit phenomenon; background for Benford tests."
    },
    {
      "a": "Ramachandran, S",
      "t": "India state assembly elections: Where is the level playing field?",
      "v": "The Diplomat 13 January, 2022, https://thediplomat.com/2022/01/india-state-assembly-elections-where-is-the-level-playing-field/",
      "role": "Reports concerns about election scheduling and the playing field in India; empirical context."
    },
    {
      "a": "Repucci, S. and A. Slipowitz",
      "t": "Democracy under siege",
      "v": "Freedom House, 2021",
      "role": "Freedom House report on democratic decline; context."
    },
    {
      "a": "Rohmetra, A",
      "t": "Percentage of voters who don’t trust ECI nearly doubled in last 5 yrs – CSDS-Lokniti survey",
      "v": "The Print 15 April, 2024, https://theprint.in/politics/percentage-of-voters-who-dont-trust-eci-nearly-doubled-in-last-5-yrs-csds-lokniti-survey/2040206/",
      "role": "Reports declining voter trust in India's Election Commission; empirical context and conclusion."
    },
    {
      "a": "Rozenas, A",
      "t": "Detecting election fraud from irregularities in vote-share distributions",
      "v": "Political Analysis 25(1), 41–56, 2017",
      "role": "Vote-share distribution shape test; source of the UP shape test and Russia benchmark."
    },
    {
      "a": "Rundlett, A. and M. W. Svolik",
      "t": "Deliver the vote! micromotives and macrobehavior in electoral fraud",
      "v": "American Political Science Review 110(1), 180–197, 2016",
      "role": "Micro-level analysis of electoral fraud; background on local manipulation."
    },
    {
      "a": "Şaşmaz, A., A. H. Yagci, and D. Ziblatt",
      "t": "Checks and balances: Evidence from a survey experiment in Turkey",
      "v": "Comparative Political Studies, 00104140211066216, 2022",
      "role": "Survey experiment on checks and balances in Turkey; background on backsliding."
    },
    {
      "a": "Scheppele, K. L",
      "t": "How Viktor Orbán wins",
      "v": "Journal of Democracy 33(3), 45–61, 2022",
      "role": "On Viktor Orban's consolidation of power; context on democratic backsliding."
    },
    {
      "a": "Shikano, S. and V. Mack",
      "t": "When does the second-digit Benford’s law-test signal an election fraud?",
      "v": "Jahrbücher für Nationalökonomie & Statistik 231(5+6), 2011",
      "role": "Shows when the second-digit Benford test can mislead; caveat for the Benford analysis."
    },
    {
      "a": "Sridharan, E. and M. Vaishnav",
      "t": "Election Commission of India",
      "v": "Rethinking Public Institutions in India, 417–63, 2017",
      "role": "Describes India's Election Commission and its integrity; context."
    },
    {
      "a": "Thachil, T",
      "t": "Elite parties and poor voters: Theory and evidence from India",
      "v": "American Political Science Review 108(2), 454–477, 2014",
      "role": "Uses NES data on elite parties and poor voters; survey source."
    },
    {
      "a": "Tiwari, A",
      "t": "Behind BJP’s stunning win in UP bye-poll, police coercion and dodgy voter slips, claim Muslim voters",
      "v": "Scroll.in 28 November, 2024, https://scroll.in/article/1076180/behind-bjps-stunning-win-in-up-bye-poll-police-coercion-and-dodgy-voter-slips-claim-muslim-voters",
      "role": "Reports coercion allegations in a 2024 Uttar Pradesh bye-election; recent context."
    },
    {
      "a": "Trivedi, D",
      "t": "Missing voters",
      "v": "Frontline 26 April, 2019, https://frontline.thehindu.com/cover-story/article26781550.ece",
      "role": "Reports missing voters; empirical context."
    },
    {
      "a": "Uppal, Y",
      "t": "The disadvantaged incumbents: estimating incumbency effects in Indian state legislatures",
      "v": "Public Choice 138(1-2), 9–27, 2009",
      "role": "Finds no McCrary failure for incumbent win margins in Indian state elections; precedent."
    },
    {
      "a": "Uzogara, E. E",
      "t": "Democracy Intercepted.",
      "v": "2023",
      "role": "On social-media campaigns and democracy; cited in the social media section."
    },
    {
      "a": "Varshney, A",
      "t": "Modi consolidates power: Electoral vibrancy, mounting liberal deficits",
      "v": "Journal of Democracy 30(4), 63–77, 2019",
      "role": "Background on the 2019 election and the BJP's consolidation of power."
    },
    {
      "a": "Vogl, T. S",
      "t": "Race and the politics of close elections",
      "v": "Journal of Public Economics 109, 101–113, 2014",
      "role": "Documents precise control via campaigning in US close elections; comparative benchmark."
    },
    {
      "a": "Waldner, D. and E. Lust",
      "t": "Unwelcome change: Coming to terms with democratic backsliding",
      "v": "Annual Review of Political Science 21(1), 93–113, 2018",
      "role": "Review of democratic backsliding; framing."
    },
    {
      "a": "Ziblatt, D",
      "t": "Shaping democratic practice and the causes of electoral fraud: The case of nineteenth-century Germany",
      "v": "American Political Science Review 103(1), 1–21, 2009",
      "role": "Historical study of electoral fraud in 19th-century Germany; background."
    },
    {
      "a": "Zitzewitz, E",
      "t": "Forensic economics",
      "v": "Journal of Economic Literature 50(3), 731–769, 2012",
      "role": "Review of forensic economics; background."
    }
  ],
  "heights": [
    0,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419
  ]
};
