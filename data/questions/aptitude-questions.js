window.CCEE_QUESTIONS = window.CCEE_QUESTIONS || {};
window.CCEE_QUESTIONS.apt = [
  {
    "id": "APT-Q001",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-divisibility"
    ],
    "topic": "Number System",
    "subtopic": "Divisibility",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Which of the following numbers is completely divisible by **11**?",
    "options": [
      {
        "id": "opt-01",
        "text": "4823718",
        "explanation": "Odd sum = 8+7+2+4 = 21; Even sum = 1+3+8 = 12; Diff = 9 (not div by 11)."
      },
      {
        "id": "opt-02",
        "text": "4832718",
        "explanation": "Correct: Odd sum = 8+7+3+4 = 22; Even sum = 1+2+8 = 11; Diff = 11 (divisible by 11)."
      },
      {
        "id": "opt-03",
        "text": "57463822",
        "explanation": "Odd sum = 23; Even sum = 14; Diff = 9 (not div by 11)."
      },
      {
        "id": "opt-04",
        "text": "31131131",
        "explanation": "Odd sum = 1+1+3+1 = 6; Even sum = 3+1+1+3 = 8; Diff = 2."
      },
      {
        "id": "opt-05",
        "text": "1234567",
        "explanation": "Odd sum = 16; Even sum = 12; Diff = 4."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "A number is divisible by 11 iff |(sum of digits at odd places) - (sum of digits at even places)| is 0 or a multiple of 11.",
    "example": "Directly matches R.S. Aggarwal Number System rule.",
    "examTrap": "Forgetting that a difference of 0 ALSO means divisible by 11.",
    "keyTakeaway": "Divisibility by 11: alternating digit sum diff = 0 or multiple of 11.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q002",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-unit-digit"
    ],
    "topic": "Number System",
    "subtopic": "Unit Digit",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "What is the **unit's digit** in the product $(2467)^{153} \\times (341)^{72}$?",
    "options": [
      {
        "id": "opt-01",
        "text": "1",
        "explanation": "Ignores the factor of 7."
      },
      {
        "id": "opt-02",
        "text": "3",
        "explanation": "Incorrect remainder cycle."
      },
      {
        "id": "opt-03",
        "text": "7",
        "explanation": "Correct: 7 has cycle length 4; 153 mod 4 = 1 -> 7^1 = 7; 1^72 = 1; 7 x 1 = 7."
      },
      {
        "id": "opt-04",
        "text": "9",
        "explanation": "Would occur for 7^2."
      },
      {
        "id": "opt-05",
        "text": "0",
        "explanation": "Only occurs if factors 2 and 5 are present."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Unit digit of powers of 7 repeats every 4: (7, 9, 3, 1). Since 152 is divisible by 4, $7^{153}$ ends in 7.",
    "example": "Shortcut: divide exponent by 4 and keep the remainder.",
    "examTrap": "Multiplying out the whole number instead of using cyclicity.",
    "keyTakeaway": "Unit digit of 7^n follows cycle (7, 9, 3, 1).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q003",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-relationship"
    ],
    "topic": "HCF & LCM",
    "subtopic": "Relationship",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "The HCF and LCM of two numbers are **12** and **336** respectively. If one number is **84**, what is the other number?",
    "options": [
      {
        "id": "opt-01",
        "text": "36",
        "explanation": "Incorrect: 12 * 336 / 84 != 36."
      },
      {
        "id": "opt-02",
        "text": "48",
        "explanation": "Correct: (HCF x LCM) / 84 = (12 x 336) / 84 = 48."
      },
      {
        "id": "opt-03",
        "text": "72",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "96",
        "explanation": "Double the correct answer."
      },
      {
        "id": "opt-05",
        "text": "24",
        "explanation": "Half the correct answer."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Product of two numbers = HCF x LCM. Other number = (12 x 336) / 84 = 12 x 4 = 48.",
    "example": "Always cancel common factors (336 / 84 = 4) before multiplying.",
    "examTrap": "Remember: this formula holds strictly for TWO numbers, not three!",
    "keyTakeaway": "a x b = HCF(a,b) x LCM(a,b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q004",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-bells-problem"
    ],
    "topic": "HCF & LCM",
    "subtopic": "Bells Problem",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Three traffic lights change every **48 s, 72 s, and 108 s**. If they change together at **8:20:00 AM**, when will they next change together?",
    "options": [
      {
        "id": "opt-01",
        "text": "8:25:12 AM",
        "explanation": "Incorrect LCM."
      },
      {
        "id": "opt-02",
        "text": "8:27:12 AM",
        "explanation": "Correct: LCM(48, 72, 108) = 432 s = 7 min 12 s -> 8:27:12 AM."
      },
      {
        "id": "opt-03",
        "text": "8:28:00 AM",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "8:30:12 AM",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "8:24:32 AM",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "48 = 2^4*3, 72 = 2^3*3^2, 108 = 2^2*3^3. LCM = 2^4*3^3 = 16*27 = 432 s = 7 min 12 s.",
    "example": "Add 7 min 12 s to 8:20:00 -> 8:27:12 AM.",
    "examTrap": "Using HCF instead of LCM.",
    "keyTakeaway": "Simultaneous recurrence problems always use LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q005",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-recurring-decimals"
    ],
    "topic": "Decimal Fractions",
    "subtopic": "Recurring Decimals",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Express the recurring decimal $0.\\overline{36}$ as a vulgar fraction in lowest terms:",
    "options": [
      {
        "id": "opt-01",
        "text": "36/100",
        "explanation": "Ignores the repeating bar."
      },
      {
        "id": "opt-02",
        "text": "4/11",
        "explanation": "Correct: 36/99 = 4/11."
      },
      {
        "id": "opt-03",
        "text": "9/25",
        "explanation": "Equals non-recurring 0.36."
      },
      {
        "id": "opt-04",
        "text": "35/99",
        "explanation": "Incorrect numerator."
      },
      {
        "id": "opt-05",
        "text": "4/13",
        "explanation": "Equals 0.3076..."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Pure recurring decimal with k repeating digits puts the digits over k nines: 36/99 = 4/11.",
    "example": "0.555... = 5/9; 0.123123... = 123/999.",
    "examTrap": "Putting 100 in the denominator instead of 99.",
    "keyTakeaway": "Pure recurring: divide repeating block by 9s.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q006",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-algebraic-identity"
    ],
    "topic": "Simplification",
    "subtopic": "Algebraic Identity",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Evaluate: $\\frac{(489 + 375)^2 - (489 - 375)^2}{489 \\times 375}$",
    "options": [
      {
        "id": "opt-01",
        "text": "1",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "2",
        "explanation": "That is for (+) between the squares: 2(a^2+b^2)."
      },
      {
        "id": "opt-03",
        "text": "4",
        "explanation": "Correct: [(a+b)^2 - (a-b)^2] / (ab) = 4ab / ab = 4."
      },
      {
        "id": "opt-04",
        "text": "114",
        "explanation": "Equals a - b."
      },
      {
        "id": "opt-05",
        "text": "864",
        "explanation": "Equals a + b."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Algebraic identity: $(a+b)^2 - (a-b)^2 = 4ab$. Dividing by $ab$ gives 4 immediately with zero long multiplication.",
    "example": "Huge time-saver in MCQ exams.",
    "examTrap": "Confusing 4ab (minus between squares) with 2(a^2+b^2) (plus between squares).",
    "keyTakeaway": "(a+b)^2 - (a-b)^2 = 4ab.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q007",
    "subjectId": "apt",
    "moduleId": "apt-m2",
    "topicIds": [
      "apt-m2"
    ],
    "subtopicIds": [
      "apt-m2-weighted-average"
    ],
    "topic": "Average",
    "subtopic": "Weighted Average",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "The average weight of 20 students is **45 kg**. If the teacher's weight is included, the average increases to **46 kg**. What is the teacher's weight?",
    "options": [
      {
        "id": "opt-01",
        "text": "46 kg",
        "explanation": "Just the new average."
      },
      {
        "id": "opt-02",
        "text": "65 kg",
        "explanation": "Forgets the teacher's own baseline weight of 45 kg (20 x 1 + 45 = 65)."
      },
      {
        "id": "opt-03",
        "text": "66 kg",
        "explanation": "Correct: 21*46 - 20*45 = 966 - 900 = 66 kg."
      },
      {
        "id": "opt-04",
        "text": "68 kg",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "70 kg",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Shortcut: New value = old avg + (new count * increase) = 45 + (21 * 1) = 66 kg.",
    "example": "Adding 1 kg to each of the 21 people requires 21 extra kg above 45.",
    "examTrap": "Multiplying increase by old count (20) instead of new count (21).",
    "keyTakeaway": "New member = Old Avg + New Count * Change.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q008",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "If a price is increased by **20%** and then decreased by **20%**, what is the net percentage change?",
    "options": [
      {
        "id": "opt-01",
        "text": "0% (no change)",
        "explanation": "Classic trap! The 20% decrease applies to the higher value 120."
      },
      {
        "id": "opt-02",
        "text": "4% decrease",
        "explanation": "Correct: 100 -> 120 -> 96 (net -4%)."
      },
      {
        "id": "opt-03",
        "text": "4% increase",
        "explanation": "Wrong sign."
      },
      {
        "id": "opt-04",
        "text": "2% decrease",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "10% decrease",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Shortcut: for +x% followed by -x%, net change is always $-x^2 / 100$% = $-400/100 = -4$%.",
    "example": "100 * 1.20 * 0.80 = 96.",
    "examTrap": "Adding +20% and -20% to get 0%.",
    "keyTakeaway": "+x% and -x% always gives -(x^2/100)%.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q009",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "An item is bought for **Rs. 400** and sold for **Rs. 500**. What is the **profit percentage**?",
    "options": [
      {
        "id": "opt-01",
        "text": "20%",
        "explanation": "Mistakenly uses SP (500) as base: 100/500."
      },
      {
        "id": "opt-02",
        "text": "25%",
        "explanation": "Correct: (Profit / CP) * 100 = (100 / 400) * 100 = 25%."
      },
      {
        "id": "opt-03",
        "text": "100%",
        "explanation": "Profit amount in rupees, not %."
      },
      {
        "id": "opt-04",
        "text": "12.5%",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Profit % is ALWAYS calculated on Cost Price (CP) unless stated otherwise: (500 - 400) / 400 * 100 = 25%.",
    "example": "Base = CP = 400.",
    "examTrap": "Dividing profit by Selling Price (500) instead of Cost Price (400).",
    "keyTakeaway": "Profit % = (Profit / CP) * 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q010",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-sharing"
    ],
    "topic": "Ratio & Proportion",
    "subtopic": "Sharing",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Rs. 600 is divided between A and B in the ratio **2 : 3**. What is B's share?",
    "options": [
      {
        "id": "opt-01",
        "text": "Rs. 240",
        "explanation": "That is A's share (2/5 of 600)."
      },
      {
        "id": "opt-02",
        "text": "Rs. 300",
        "explanation": "Equal split, ignoring ratio."
      },
      {
        "id": "opt-03",
        "text": "Rs. 360",
        "explanation": "Correct: (3 / (2+3)) * 600 = (3/5)*600 = Rs. 360."
      },
      {
        "id": "opt-04",
        "text": "Rs. 400",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Rs. 420",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Total parts = 2 + 3 = 5. One part = 600/5 = 120. B gets 3 parts = Rs. 360.",
    "example": "Check: 240 + 360 = 600.",
    "examTrap": "Returning A's share instead of B's.",
    "keyTakeaway": "Sum parts first, then multiply.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 13"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q011",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined-work"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined Work",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "A completes a job in **10 days** and B completes it in **15 days**. Working together, how many days will they take?",
    "options": [
      {
        "id": "opt-01",
        "text": "5 days",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "6 days",
        "explanation": "Correct: (10*15)/(10+15) = 150/25 = 6 days."
      },
      {
        "id": "opt-03",
        "text": "7.5 days",
        "explanation": "Incorrect average."
      },
      {
        "id": "opt-04",
        "text": "12.5 days",
        "explanation": "Average of 10 and 15 (invalid)."
      },
      {
        "id": "opt-05",
        "text": "25 days",
        "explanation": "Adds days instead of rates."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Combined rate = 1/10 + 1/15 = 5/30 = 1/6 job/day -> 6 days.",
    "example": "Shortcut: ab / (a + b) = 150 / 25 = 6.",
    "examTrap": "Taking the simple average (12.5 days).",
    "keyTakeaway": "Together time = (a * b) / (a + b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q012",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-inlet-&-outlet"
    ],
    "topic": "Pipes & Cisterns",
    "subtopic": "Inlet & Outlet",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Pipe A fills a tank in **12 hours** and leak B empties it in **24 hours**. If both are open, how long to fill the empty tank?",
    "options": [
      {
        "id": "opt-01",
        "text": "8 hours",
        "explanation": "Adds rates instead of subtracting leak."
      },
      {
        "id": "opt-02",
        "text": "12 hours",
        "explanation": "Ignores the leak."
      },
      {
        "id": "opt-03",
        "text": "18 hours",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "24 hours",
        "explanation": "Correct: 1/12 - 1/24 = 1/24 tank/hr -> 24 hours."
      },
      {
        "id": "opt-05",
        "text": "36 hours",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Net rate = fill - empty = 1/12 - 1/24 = 1/24 tank per hour, so total time = 24 hours.",
    "example": "Always check whether the second pipe fills (+) or empties (-).",
    "examTrap": "Adding instead of subtracting the emptying rate.",
    "keyTakeaway": "Net rate = Inflow - Outflow.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q013",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-average-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Average Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A car travels from city A to B at **40 km/h** and returns along the same route at **60 km/h**. What is its **average speed**?",
    "options": [
      {
        "id": "opt-01",
        "text": "45 km/h",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "48 km/h",
        "explanation": "Correct: 2*40*60 / (40+60) = 4800 / 100 = 48 km/h."
      },
      {
        "id": "opt-03",
        "text": "50 km/h",
        "explanation": "Arithmetic mean trap! Wrong for equal distances."
      },
      {
        "id": "opt-04",
        "text": "52 km/h",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "55 km/h",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "For equal distances at speeds x and y, average speed is the harmonic mean: $2xy / (x+y)$.",
    "example": "Verify with d=120 km: time = 3h + 2h = 5h; total dist = 240 km -> 240/5 = 48 km/h.",
    "examTrap": "Using (40+60)/2 = 50 km/h.",
    "keyTakeaway": "Equal distance avg speed = 2xy / (x + y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q014",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-unit-conversion"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Unit Conversion",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A **150 m** long train running at **54 km/h** crosses a pole. How many seconds does it take?",
    "options": [
      {
        "id": "opt-01",
        "text": "5 s",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "8 s",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-03",
        "text": "10 s",
        "explanation": "Correct: 54 km/h = 54*(5/18) = 15 m/s; Time = 150 / 15 = 10 s."
      },
      {
        "id": "opt-04",
        "text": "12 s",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "15 s",
        "explanation": "Uses m/s value as seconds."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Convert km/h to m/s by multiplying by 5/18: 54 * 5/18 = 15 m/s. Distance = train length = 150 m.",
    "example": "Shortcut: km/h -> m/s multiply by 5/18; reverse multiply by 18/5.",
    "examTrap": "Forgetting to convert km/h to m/s before dividing meters.",
    "keyTakeaway": "54 km/h = 15 m/s; Time = Length / Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q015",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-si-vs-ci"
    ],
    "topic": "Simple & Compound Interest",
    "subtopic": "SI vs CI",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "What is the **difference between CI and SI** on **Rs. 10,000** at **10% p.a.** for **2 years**?",
    "options": [
      {
        "id": "opt-01",
        "text": "Rs. 50",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "Rs. 100",
        "explanation": "Correct: P * (R/100)^2 = 10000 * (0.1)^2 = Rs. 100."
      },
      {
        "id": "opt-03",
        "text": "Rs. 200",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "Rs. 1,000",
        "explanation": "Equals 1 year's SI."
      },
      {
        "id": "opt-05",
        "text": "Rs. 2,100",
        "explanation": "Equals total 2-year CI."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "For 2 years, CI - SI = $P (R/100)^2 = 10000 \\times 0.01 = 100$. (Because CI earns interest on year-1 interest: 10% of 1000 = 100.)",
    "example": "Verify: SI = 2000; CI = 1000 + 1100 = 2100; diff = 100.",
    "examTrap": "Confusing total CI (2100) with CI - SI difference (100).",
    "keyTakeaway": "2-year CI - SI = P * (R/100)^2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q016",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ratio"
    ],
    "topic": "Mixtures & Alligation",
    "subtopic": "Ratio",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "In what ratio must rice at **Rs. 30/kg** be mixed with rice at **Rs. 45/kg** to get a mixture worth **Rs. 35/kg**?",
    "options": [
      {
        "id": "opt-01",
        "text": "1 : 2",
        "explanation": "Reversed ratio!"
      },
      {
        "id": "opt-02",
        "text": "2 : 1",
        "explanation": "Correct: (45 - 35) : (35 - 30) = 10 : 5 = 2 : 1."
      },
      {
        "id": "opt-03",
        "text": "3 : 2",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "2 : 3",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "3 : 1",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Rule of alligation: Cheaper : Dearer = (Dearer - Mean) : (Mean - Cheaper) = (45-35) : (35-30) = 10:5 = 2:1.",
    "example": "Check: (2*30 + 1*45)/3 = 105/3 = Rs. 35/kg.",
    "examTrap": "Reversing the order to 1:2 (which gives Rs. 40/kg).",
    "keyTakeaway": "More weight goes to whichever price is CLOSER to the mean.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 21"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q017",
    "subjectId": "apt",
    "moduleId": "apt-m6",
    "topicIds": [
      "apt-m6"
    ],
    "subtopicIds": [
      "apt-m6-area"
    ],
    "topic": "Mensuration",
    "subtopic": "Area",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "If the side of a square is increased by **10%**, by what percentage does its **area** increase?",
    "options": [
      {
        "id": "opt-01",
        "text": "10%",
        "explanation": "Only linear perimeter increases by 10%."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Forgets the cross term (+1%)."
      },
      {
        "id": "opt-03",
        "text": "21%",
        "explanation": "Correct: 1.1 x 1.1 = 1.21 -> +21%."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "100%",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Successive change: $10 + 10 + (10 \\times 10)/100 = 21\\%$.",
    "example": "10x10=100 becomes 11x11=121 -> 21% increase.",
    "examTrap": "Assuming area increases by the same % as side length.",
    "keyTakeaway": "Area scales as square of side factor.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 24"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q018",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle-formula"
    ],
    "topic": "Clocks",
    "subtopic": "Angle Formula",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "What is the smaller angle between the hour and minute hands of a clock at **3:30**?",
    "options": [
      {
        "id": "opt-01",
        "text": "90 degrees",
        "explanation": "Forgets the hour hand moved past 3."
      },
      {
        "id": "opt-02",
        "text": "75 degrees",
        "explanation": "Correct: |30*3 - 5.5*30| = |90 - 165| = 75 degrees."
      },
      {
        "id": "opt-03",
        "text": "60 degrees",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "105 degrees",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "15 degrees",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Angle formula: $|30H - 5.5M| = |90 - 165| = 75^\\circ$.",
    "example": "At 3:30, minute hand is at 6 (180\u00b0), hour hand is halfway between 3 and 4 (105\u00b0); 180 - 105 = 75\u00b0.",
    "examTrap": "Assuming the hour hand stays frozen on 3.",
    "keyTakeaway": "Clock angle = |30H - 5.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q019",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-two-dice"
    ],
    "topic": "Probability",
    "subtopic": "Two Dice",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Two fair six-sided dice are thrown simultaneously. What is the probability of getting a **sum of 7**?",
    "options": [
      {
        "id": "opt-01",
        "text": "1/12",
        "explanation": "Too low (only 3 outcomes)."
      },
      {
        "id": "opt-02",
        "text": "1/6",
        "explanation": "Correct: 6 favorable outcomes {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} out of 36 = 6/36 = 1/6."
      },
      {
        "id": "opt-03",
        "text": "1/9",
        "explanation": "Equals probability of sum 5 or 9."
      },
      {
        "id": "opt-04",
        "text": "5/36",
        "explanation": "Equals probability of sum 6 or 8."
      },
      {
        "id": "opt-05",
        "text": "1/3",
        "explanation": "Too high."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Sum 7 is the most likely total on two fair dice (6/36 = 1/6).",
    "example": "Memorize the two-dice sum triangle: 1,2,3,4,5,6,5,4,3,2,1 out of 36.",
    "examTrap": "Forgetting (3,4) and (4,3) are distinct ordered outcomes.",
    "keyTakeaway": "P(sum=7 on two dice) = 6/36 = 1/6.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 31"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q020",
    "subjectId": "apt",
    "moduleId": "apt-m8",
    "topicIds": [
      "apt-m8"
    ],
    "subtopicIds": [
      "apt-m8-pie-chart"
    ],
    "topic": "Data Interpretation",
    "subtopic": "Pie Chart",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "In a pie chart representing a total budget of **Rs. 7,20,000**, a sector has a central angle of **$72^\\circ$**. What amount does it represent?",
    "options": [
      {
        "id": "opt-01",
        "text": "Rs. 72,000",
        "explanation": "Confuses degrees with 10%."
      },
      {
        "id": "opt-02",
        "text": "Rs. 1,44,000",
        "explanation": "Correct: (72 / 360) * 720000 = (1/5) * 720000 = Rs. 1,44,000."
      },
      {
        "id": "opt-03",
        "text": "Rs. 1,80,000",
        "explanation": "Would be 90 degrees (25%)."
      },
      {
        "id": "opt-04",
        "text": "Rs. 2,16,000",
        "explanation": "Would be 108 degrees (30%)."
      },
      {
        "id": "opt-05",
        "text": "Rs. 1,20,000",
        "explanation": "Would be 60 degrees."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Since $360^\\circ$ represents 100%, $72^\\circ / 360^\\circ = 1/5 = 20\\%$. 20% of 7,20,000 = 1,44,000.",
    "example": "Quick conversion: $3.6^\\circ = 1\\%$.",
    "examTrap": "Dividing by 100 instead of 360.",
    "keyTakeaway": "Sector Value = (Angle / 360) * Total.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 38"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q021",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 12% of 250?",
    "options": [
      {
        "id": "opt-01",
        "text": "30",
        "explanation": "Correct: (12/100)\u00d7250=30."
      },
      {
        "id": "opt-02",
        "text": "60",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "35",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "20",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "40",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(12/100)\u00d7250=30.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q022",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 15% of 400?",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Correct: (15/100)\u00d7400=60."
      },
      {
        "id": "opt-02",
        "text": "65",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "70",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "120",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(15/100)\u00d7400=60.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q023",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 20% of 350?",
    "options": [
      {
        "id": "opt-01",
        "text": "75",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "60",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "140",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "70",
        "explanation": "Correct: (20/100)\u00d7350=70."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(20/100)\u00d7350=70.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q024",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 25% of 480?",
    "options": [
      {
        "id": "opt-01",
        "text": "240",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "130",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "110",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "120",
        "explanation": "Correct: (25/100)\u00d7480=120."
      },
      {
        "id": "opt-05",
        "text": "125",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(25/100)\u00d7480=120.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q025",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 30% of 600?",
    "options": [
      {
        "id": "opt-01",
        "text": "190",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "170",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "180",
        "explanation": "Correct: (30/100)\u00d7600=180."
      },
      {
        "id": "opt-04",
        "text": "360",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "185",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(30/100)\u00d7600=180.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q026",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 35% of 200?",
    "options": [
      {
        "id": "opt-01",
        "text": "140",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "75",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "60",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "70",
        "explanation": "Correct: (35/100)\u00d7200=70."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(35/100)\u00d7200=70.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q027",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 40% of 450?",
    "options": [
      {
        "id": "opt-01",
        "text": "360",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "170",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "185",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "180",
        "explanation": "Correct: (40/100)\u00d7450=180."
      },
      {
        "id": "opt-05",
        "text": "190",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(40/100)\u00d7450=180.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q028",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 45% of 200?",
    "options": [
      {
        "id": "opt-01",
        "text": "95",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "100",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "180",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "90",
        "explanation": "Correct: (45/100)\u00d7200=90."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(45/100)\u00d7200=90.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q029",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 5% of 800?",
    "options": [
      {
        "id": "opt-01",
        "text": "45",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "40",
        "explanation": "Correct: (5/100)\u00d7800=40."
      },
      {
        "id": "opt-03",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "30",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(5/100)\u00d7800=40.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q030",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 8% of 500?",
    "options": [
      {
        "id": "opt-01",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "30",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "40",
        "explanation": "Correct: (8/100)\u00d7500=40."
      },
      {
        "id": "opt-05",
        "text": "45",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(8/100)\u00d7500=40.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q031",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 18% of 300?",
    "options": [
      {
        "id": "opt-01",
        "text": "59",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "54",
        "explanation": "Correct: (18/100)\u00d7300=54."
      },
      {
        "id": "opt-03",
        "text": "64",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "44",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "108",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(18/100)\u00d7300=54.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q032",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 22% of 500?",
    "options": [
      {
        "id": "opt-01",
        "text": "110",
        "explanation": "Correct: (22/100)\u00d7500=110."
      },
      {
        "id": "opt-02",
        "text": "220",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "100",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "115",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "120",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(22/100)\u00d7500=110.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q033",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 16% of 250?",
    "options": [
      {
        "id": "opt-01",
        "text": "45",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "30",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "40",
        "explanation": "Correct: (16/100)\u00d7250=40."
      },
      {
        "id": "opt-05",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(16/100)\u00d7250=40.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q034",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 24% of 250?",
    "options": [
      {
        "id": "opt-01",
        "text": "70",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "60",
        "explanation": "Correct: (24/100)\u00d7250=60."
      },
      {
        "id": "opt-03",
        "text": "120",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "65",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(24/100)\u00d7250=60.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q035",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 60% of 350?",
    "options": [
      {
        "id": "opt-01",
        "text": "220",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "210",
        "explanation": "Correct: (60/100)\u00d7350=210."
      },
      {
        "id": "opt-03",
        "text": "215",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "420",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "200",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(60/100)\u00d7350=210.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q036",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 75% of 160?",
    "options": [
      {
        "id": "opt-01",
        "text": "110",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "130",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "120",
        "explanation": "Correct: (75/100)\u00d7160=120."
      },
      {
        "id": "opt-04",
        "text": "240",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "125",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(75/100)\u00d7160=120.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q037",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 12.5% of 320?",
    "options": [
      {
        "id": "opt-01",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "40",
        "explanation": "Correct: (12.5/100)\u00d7320=40."
      },
      {
        "id": "opt-03",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "45",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "30",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(12.5/100)\u00d7320=40.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q038",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 37.5% of 160?",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Correct: (37.5/100)\u00d7160=60."
      },
      {
        "id": "opt-02",
        "text": "120",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "50",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "70",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "65",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(37.5/100)\u00d7160=60.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q039",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 10% of 950?",
    "options": [
      {
        "id": "opt-01",
        "text": "190",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "105",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "85",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "95",
        "explanation": "Correct: (10/100)\u00d7950=95."
      },
      {
        "id": "opt-05",
        "text": "100",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(10/100)\u00d7950=95.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q040",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 50% of 740?",
    "options": [
      {
        "id": "opt-01",
        "text": "380",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "360",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "370",
        "explanation": "Correct: (50/100)\u00d7740=370."
      },
      {
        "id": "opt-04",
        "text": "740",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "375",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(50/100)\u00d7740=370.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q041",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 6% of 700?",
    "options": [
      {
        "id": "opt-01",
        "text": "84",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "52",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "42",
        "explanation": "Correct: (6/100)\u00d7700=42."
      },
      {
        "id": "opt-04",
        "text": "47",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "32",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(6/100)\u00d7700=42.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q042",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 14% of 500?",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "75",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "140",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "70",
        "explanation": "Correct: (14/100)\u00d7500=70."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(14/100)\u00d7500=70.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q043",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 28% of 250?",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "75",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "70",
        "explanation": "Correct: (28/100)\u00d7250=70."
      },
      {
        "id": "opt-04",
        "text": "80",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "140",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(28/100)\u00d7250=70.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q044",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 32% of 250?",
    "options": [
      {
        "id": "opt-01",
        "text": "70",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "85",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "160",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "80",
        "explanation": "Correct: (32/100)\u00d7250=80."
      },
      {
        "id": "opt-05",
        "text": "90",
        "explanation": "Incorrect. Watch decimal place."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(32/100)\u00d7250=80.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q045",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-direct-%"
    ],
    "topic": "Percentage",
    "subtopic": "Direct %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "What is 80% of 225?",
    "options": [
      {
        "id": "opt-01",
        "text": "170",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-02",
        "text": "185",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-03",
        "text": "190",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-04",
        "text": "360",
        "explanation": "Incorrect. Watch decimal place."
      },
      {
        "id": "opt-05",
        "text": "180",
        "explanation": "Correct: (80/100)\u00d7225=180."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(80/100)\u00d7225=180.",
    "example": "Use fraction equivalents.",
    "examTrap": "Watch decimal place.",
    "keyTakeaway": "x% of y = xy/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q046",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +10% then +10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "23%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "21%",
        "explanation": "Correct: 10+(10)+(10\u00d710)/100=21%."
      },
      {
        "id": "opt-04",
        "text": "20%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "17%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "10+(10)+(10\u00d710)/100=21%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q047",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +10% then +20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "30%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "34%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "36%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "28%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "32%",
        "explanation": "Correct: 10+(20)+(10\u00d720)/100=32%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "10+(20)+(10\u00d720)/100=32%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q048",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +20% then +10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "36%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "30%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "32%",
        "explanation": "Correct: 20+(10)+(20\u00d710)/100=32%."
      },
      {
        "id": "opt-04",
        "text": "28%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "34%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "20+(10)+(20\u00d710)/100=32%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q049",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +15% then +15%?",
    "options": [
      {
        "id": "opt-01",
        "text": "34.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "28.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "36.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "32.25%",
        "explanation": "Correct: 15+(15)+(15\u00d715)/100=32.25%."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "15+(15)+(15\u00d715)/100=32.25%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q050",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +20% then +25%?",
    "options": [
      {
        "id": "opt-01",
        "text": "50%",
        "explanation": "Correct: 20+(25)+(20\u00d725)/100=50%."
      },
      {
        "id": "opt-02",
        "text": "52%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "54%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "46%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "45%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "20+(25)+(20\u00d725)/100=50%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q051",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +25% then +20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "46%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "50%",
        "explanation": "Correct: 25+(20)+(25\u00d720)/100=50%."
      },
      {
        "id": "opt-03",
        "text": "54%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "52%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "45%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "25+(20)+(25\u00d720)/100=50%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q052",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +30% then +10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "47%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "43%",
        "explanation": "Correct: 30+(10)+(30\u00d710)/100=43%."
      },
      {
        "id": "opt-03",
        "text": "45%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "39%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "40%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "30+(10)+(30\u00d710)/100=43%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q053",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +10% then -10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "3%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-5%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "1%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "-1%",
        "explanation": "Correct: 10+(-10)+(10\u00d7-10)/100=-1%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "10+(-10)+(10\u00d7-10)/100=-1%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q054",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +20% then -10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "8%",
        "explanation": "Correct: 20+(-10)+(20\u00d7-10)/100=8%."
      },
      {
        "id": "opt-02",
        "text": "12%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "9%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "4%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "10%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "20+(-10)+(20\u00d7-10)/100=8%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q055",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +10% then -20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "-10%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-12%",
        "explanation": "Correct: 10+(-20)+(10\u00d7-20)/100=-12%."
      },
      {
        "id": "opt-03",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "-16%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "-8%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "10+(-20)+(10\u00d7-20)/100=-12%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q056",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +25% then -20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "2%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-4%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "4%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "5%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "0%",
        "explanation": "Correct: 25+(-20)+(25\u00d7-20)/100=0%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "25+(-20)+(25\u00d7-20)/100=0%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q057",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +30% then -20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "8%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "4%",
        "explanation": "Correct: 30+(-20)+(30\u00d7-20)/100=4%."
      },
      {
        "id": "opt-03",
        "text": "6%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "10%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "30+(-20)+(30\u00d7-20)/100=4%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q058",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +40% then -25%?",
    "options": [
      {
        "id": "opt-01",
        "text": "7%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "15%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "5%",
        "explanation": "Correct: 40+(-25)+(40\u00d7-25)/100=5%."
      },
      {
        "id": "opt-04",
        "text": "1%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "9%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "40+(-25)+(40\u00d7-25)/100=5%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q059",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +50% then -20%?",
    "options": [
      {
        "id": "opt-01",
        "text": "30%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "22%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "24%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "20%",
        "explanation": "Correct: 50+(-20)+(50\u00d7-20)/100=20%."
      },
      {
        "id": "opt-05",
        "text": "16%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "50+(-20)+(50\u00d7-20)/100=20%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q060",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +50% then -50%?",
    "options": [
      {
        "id": "opt-01",
        "text": "-29%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-21%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "-23%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "-25%",
        "explanation": "Correct: 50+(-50)+(50\u00d7-50)/100=-25%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "50+(-50)+(50\u00d7-50)/100=-25%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q061",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +15% then -10%?",
    "options": [
      {
        "id": "opt-01",
        "text": "5.5%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "7.5%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "3.5%",
        "explanation": "Correct: 15+(-10)+(15\u00d7-10)/100=3.5%."
      },
      {
        "id": "opt-04",
        "text": "-0.5%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "5%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "15+(-10)+(15\u00d7-10)/100=3.5%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q062",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +20% then -15%?",
    "options": [
      {
        "id": "opt-01",
        "text": "2%",
        "explanation": "Correct: 20+(-15)+(20\u00d7-15)/100=2%."
      },
      {
        "id": "opt-02",
        "text": "4%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "-2%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "6%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "5%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "20+(-15)+(20\u00d7-15)/100=2%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q063",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +25% then -25%?",
    "options": [
      {
        "id": "opt-01",
        "text": "-10.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-2.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "-4.25%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "-6.25%",
        "explanation": "Correct: 25+(-25)+(25\u00d7-25)/100=-6.25%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "25+(-25)+(25\u00d7-25)/100=-6.25%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q064",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +30% then -30%?",
    "options": [
      {
        "id": "opt-01",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-02",
        "text": "-7%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "-13%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "-9%",
        "explanation": "Correct: 30+(-30)+(30\u00d7-30)/100=-9%."
      },
      {
        "id": "opt-05",
        "text": "-5%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "30+(-30)+(30\u00d7-30)/100=-9%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q065",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-successive-change"
    ],
    "topic": "Percentage",
    "subtopic": "Successive Change",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Net % change after +40% then -40%?",
    "options": [
      {
        "id": "opt-01",
        "text": "-16%",
        "explanation": "Correct: 40+(-40)+(40\u00d7-40)/100=-16%."
      },
      {
        "id": "opt-02",
        "text": "-14%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-03",
        "text": "-12%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-04",
        "text": "-20%",
        "explanation": "Incorrect. Include ab/100 term."
      },
      {
        "id": "opt-05",
        "text": "0%",
        "explanation": "Incorrect. Include ab/100 term."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "40+(-40)+(40\u00d7-40)/100=-16%.",
    "example": "Test on 100.",
    "examTrap": "Include ab/100 term.",
    "keyTakeaway": "Net = a+b+ab/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q066",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 200, sold at Rs. 250. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "25%",
        "explanation": "Correct: (50/200)\u00d7100=25%."
      },
      {
        "id": "opt-02",
        "text": "26%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "20.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "35%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(50/200)\u00d7100=25%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q067",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 400, sold at Rs. 460. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "13.04%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "15%",
        "explanation": "Correct: (60/400)\u00d7100=15%."
      },
      {
        "id": "opt-03",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(60/400)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q068",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 500, sold at Rs. 600. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "20%",
        "explanation": "Correct: (100/500)\u00d7100=20%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(100/500)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q069",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 800, sold at Rs. 960. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "20%",
        "explanation": "Correct: (160/800)\u00d7100=20%."
      },
      {
        "id": "opt-04",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(160/800)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q070",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 600, sold at Rs. 750. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "25%",
        "explanation": "Correct: (150/600)\u00d7100=25%."
      },
      {
        "id": "opt-02",
        "text": "20.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "26%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "35%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(150/600)\u00d7100=25%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q071",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 1000, sold at Rs. 1150. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "15%",
        "explanation": "Correct: (150/1000)\u00d7100=15%."
      },
      {
        "id": "opt-02",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "13.04%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(150/1000)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q072",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 1200, sold at Rs. 1500. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "20.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "35%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "26%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Correct: (300/1200)\u00d7100=25%."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(300/1200)\u00d7100=25%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q073",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 250, sold at Rs. 300. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Correct: (50/250)\u00d7100=20%."
      },
      {
        "id": "opt-03",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(50/250)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q074",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 300, sold at Rs. 360. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "20%",
        "explanation": "Correct: (60/300)\u00d7100=20%."
      },
      {
        "id": "opt-05",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(60/300)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q075",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 450, sold at Rs. 540. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Correct: (90/450)\u00d7100=20%."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(90/450)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q076",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 500, sold at Rs. 425. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "17.65%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "15%",
        "explanation": "Correct: (75/500)\u00d7100=15%."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(75/500)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q077",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 400, sold at Rs. 340. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "15%",
        "explanation": "Correct: (60/400)\u00d7100=15%."
      },
      {
        "id": "opt-02",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "17.65%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(60/400)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q078",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 600, sold at Rs. 480. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "25.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "20%",
        "explanation": "Correct: (120/600)\u00d7100=20%."
      },
      {
        "id": "opt-04",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "21%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(120/600)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q079",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 800, sold at Rs. 680. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "17.65%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "15%",
        "explanation": "Correct: (120/800)\u00d7100=15%."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(120/800)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q080",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 1000, sold at Rs. 820. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "13%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "23%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "21.95%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "18%",
        "explanation": "Correct: (180/1000)\u00d7100=18%."
      },
      {
        "id": "opt-05",
        "text": "28%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(180/1000)\u00d7100=18%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q081",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 750, sold at Rs. 900. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Correct: (150/750)\u00d7100=20%."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "(150/750)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q082",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-loss-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Loss %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 200, sold at Rs. 170. Find loss %.",
    "options": [
      {
        "id": "opt-01",
        "text": "15%",
        "explanation": "Correct: (30/200)\u00d7100=15%."
      },
      {
        "id": "opt-02",
        "text": "10%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "20%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "17.65%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "(30/200)\u00d7100=15%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q083",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 160, sold at Rs. 200. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "26%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "35%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "20.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "25%",
        "explanation": "Correct: (40/160)\u00d7100=25%."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "(40/160)\u00d7100=25%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q084",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 320, sold at Rs. 400. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "20.0%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "26%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "35%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-04",
        "text": "25%",
        "explanation": "Correct: (80/320)\u00d7100=25%."
      },
      {
        "id": "opt-05",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "(80/320)\u00d7100=25%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q085",
    "subjectId": "apt",
    "moduleId": "apt-m3",
    "topicIds": [
      "apt-m3"
    ],
    "subtopicIds": [
      "apt-m3-profit-%"
    ],
    "topic": "Profit & Loss",
    "subtopic": "Profit %",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Bought at Rs. 900, sold at Rs. 1080. Find profit %.",
    "options": [
      {
        "id": "opt-01",
        "text": "25%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-02",
        "text": "30%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-03",
        "text": "20%",
        "explanation": "Correct: (180/900)\u00d7100=20%."
      },
      {
        "id": "opt-04",
        "text": "16.67%",
        "explanation": "Incorrect. Do not divide by SP."
      },
      {
        "id": "opt-05",
        "text": "15%",
        "explanation": "Incorrect. Do not divide by SP."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "(180/900)\u00d7100=20%.",
    "example": "Base is always CP.",
    "examTrap": "Do not divide by SP.",
    "keyTakeaway": "% = |Diff|/CP \u00d7 100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q086",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 1000 at 5% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "101",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "102",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "100",
        "explanation": "Correct: PRT/100=100."
      },
      {
        "id": "opt-04",
        "text": "200",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "50",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "PRT/100=100.",
    "example": "Amount=1100.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q087",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 2000 at 6% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "460",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "560",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "360",
        "explanation": "Correct: PRT/100=360."
      },
      {
        "id": "opt-04",
        "text": "720",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "310",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "PRT/100=360.",
    "example": "Amount=2360.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q088",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 1500 at 8% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "240",
        "explanation": "Correct: PRT/100=240."
      },
      {
        "id": "opt-02",
        "text": "340",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "480",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "390",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "190",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PRT/100=240.",
    "example": "Amount=1740.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q089",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 2500 at 4% p.a. for 5 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "450",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "500",
        "explanation": "Correct: PRT/100=500."
      },
      {
        "id": "opt-03",
        "text": "1000",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "600",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "750",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=500.",
    "example": "Amount=3000.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q090",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 3000 at 10% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "1000",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "900",
        "explanation": "Correct: PRT/100=900."
      },
      {
        "id": "opt-03",
        "text": "1200",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "850",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1800",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=900.",
    "example": "Amount=3900.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q091",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 4000 at 7% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "560",
        "explanation": "Correct: PRT/100=560."
      },
      {
        "id": "opt-02",
        "text": "1120",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "660",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "960",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "510",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PRT/100=560.",
    "example": "Amount=4560.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q092",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 5000 at 6% p.a. for 4 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "1300",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "1200",
        "explanation": "Correct: PRT/100=1200."
      },
      {
        "id": "opt-03",
        "text": "1150",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "2400",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1700",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=1200.",
    "example": "Amount=6200.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q093",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 1200 at 5% p.a. for 4 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "190",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "480",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "360",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "240",
        "explanation": "Correct: PRT/100=240."
      },
      {
        "id": "opt-05",
        "text": "340",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "PRT/100=240.",
    "example": "Amount=1440.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q094",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 1800 at 5% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "220",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "270",
        "explanation": "Correct: PRT/100=270."
      },
      {
        "id": "opt-03",
        "text": "370",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "540",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "450",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=270.",
    "example": "Amount=2070.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q095",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 2400 at 5% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "240",
        "explanation": "Correct: PRT/100=240."
      },
      {
        "id": "opt-02",
        "text": "241",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "340",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "190",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "480",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PRT/100=240.",
    "example": "Amount=2640.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q096",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 3600 at 10% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "720",
        "explanation": "Correct: PRT/100=720."
      },
      {
        "id": "opt-02",
        "text": "820",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "670",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "1080",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1440",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PRT/100=720.",
    "example": "Amount=4320.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q097",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 4500 at 4% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "810",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "360",
        "explanation": "Correct: PRT/100=360."
      },
      {
        "id": "opt-03",
        "text": "720",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "310",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "460",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=360.",
    "example": "Amount=4860.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q098",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 6000 at 8% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "910",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "1560",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "960",
        "explanation": "Correct: PRT/100=960."
      },
      {
        "id": "opt-04",
        "text": "1060",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1920",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "PRT/100=960.",
    "example": "Amount=6960.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q099",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 7500 at 4% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "1000",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "900",
        "explanation": "Correct: PRT/100=900."
      },
      {
        "id": "opt-03",
        "text": "1650",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "850",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1800",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=900.",
    "example": "Amount=8400.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q100",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 8000 at 5% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "2000",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "1200",
        "explanation": "Correct: PRT/100=1200."
      },
      {
        "id": "opt-03",
        "text": "1300",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "1150",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "2400",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=1200.",
    "example": "Amount=9200.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q101",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 9000 at 6% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "1980",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "1180",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "1030",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "2160",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1080",
        "explanation": "Correct: PRT/100=1080."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "PRT/100=1080.",
    "example": "Amount=10080.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q102",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 10000 at 8% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "2500",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "2400",
        "explanation": "Correct: PRT/100=2400."
      },
      {
        "id": "opt-03",
        "text": "3400",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "2350",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "4800",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "PRT/100=2400.",
    "example": "Amount=12400.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q103",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 12000 at 5% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "1201",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "1150",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "1200",
        "explanation": "Correct: PRT/100=1200."
      },
      {
        "id": "opt-04",
        "text": "2400",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "1300",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "PRT/100=1200.",
    "example": "Amount=13200.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q104",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 500 at 12% p.a. for 3 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "180",
        "explanation": "Correct: PRT/100=180."
      },
      {
        "id": "opt-02",
        "text": "230",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "130",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-04",
        "text": "280",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "360",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PRT/100=180.",
    "example": "Amount=680.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q105",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-basic-si"
    ],
    "topic": "Simple Interest",
    "subtopic": "Basic SI",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Simple Interest on Rs. 2000 at 9% p.a. for 2 yrs?",
    "options": [
      {
        "id": "opt-01",
        "text": "560",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-02",
        "text": "720",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-03",
        "text": "360",
        "explanation": "Correct: PRT/100=360."
      },
      {
        "id": "opt-04",
        "text": "310",
        "explanation": "Incorrect. SI != Amount."
      },
      {
        "id": "opt-05",
        "text": "460",
        "explanation": "Incorrect. SI != Amount."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "PRT/100=360.",
    "example": "Amount=2360.",
    "examTrap": "SI != Amount.",
    "keyTakeaway": "SI = PRT/100.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 22"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q106",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 1000 at 10% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "10",
        "explanation": "Correct: P(R/100)\u00b2=10."
      },
      {
        "id": "opt-03",
        "text": "20",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "35",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "100",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "P(R/100)\u00b2=10.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q107",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 2000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "100",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "30",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "10",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "55",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "5",
        "explanation": "Correct: P(R/100)\u00b2=5."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "P(R/100)\u00b2=5.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q108",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 4000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "35",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "10",
        "explanation": "Correct: P(R/100)\u00b2=10."
      },
      {
        "id": "opt-03",
        "text": "200",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "20",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "60",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "P(R/100)\u00b2=10.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q109",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 5000 at 4% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "16",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "8",
        "explanation": "Correct: P(R/100)\u00b2=8."
      },
      {
        "id": "opt-03",
        "text": "58",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "33",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "200",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "P(R/100)\u00b2=8.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q110",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 5000 at 8% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "64",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "57",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "400",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "82",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "32",
        "explanation": "Correct: P(R/100)\u00b2=32."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "P(R/100)\u00b2=32.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q111",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 8000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "20",
        "explanation": "Correct: P(R/100)\u00b2=20."
      },
      {
        "id": "opt-02",
        "text": "70",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "400",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "40",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "45",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "P(R/100)\u00b2=20.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q112",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 10000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "500",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "75",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "25",
        "explanation": "Correct: P(R/100)\u00b2=25."
      },
      {
        "id": "opt-04",
        "text": "50",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "26",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "P(R/100)\u00b2=25.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q113",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 10000 at 6% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "36",
        "explanation": "Correct: P(R/100)\u00b2=36."
      },
      {
        "id": "opt-02",
        "text": "600",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "72",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "86",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "61",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "P(R/100)\u00b2=36.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q114",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 10000 at 12% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "288",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "169",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "194",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "1200",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "144",
        "explanation": "Correct: P(R/100)\u00b2=144."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "P(R/100)\u00b2=144.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q115",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 20000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "51",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "75",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "1000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "50",
        "explanation": "Correct: P(R/100)\u00b2=50."
      },
      {
        "id": "opt-05",
        "text": "100",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "P(R/100)\u00b2=50.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q116",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 20000 at 10% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "225",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "250",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "2000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "200",
        "explanation": "Correct: P(R/100)\u00b2=200."
      },
      {
        "id": "opt-05",
        "text": "400",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "P(R/100)\u00b2=200.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q117",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 25000 at 4% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "40",
        "explanation": "Correct: P(R/100)\u00b2=40."
      },
      {
        "id": "opt-02",
        "text": "80",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "1000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "90",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "65",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "P(R/100)\u00b2=40.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q118",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 25000 at 8% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "185",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "160",
        "explanation": "Correct: P(R/100)\u00b2=160."
      },
      {
        "id": "opt-03",
        "text": "210",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "2000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "320",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "P(R/100)\u00b2=160.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q119",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 50000 at 6% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "3000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "230",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "180",
        "explanation": "Correct: P(R/100)\u00b2=180."
      },
      {
        "id": "opt-04",
        "text": "360",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "205",
        "explanation": "Incorrect. Do not give total CI."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "P(R/100)\u00b2=180.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q120",
    "subjectId": "apt",
    "moduleId": "apt-m5",
    "topicIds": [
      "apt-m5"
    ],
    "subtopicIds": [
      "apt-m5-ci-si-2yr"
    ],
    "topic": "Compound Interest",
    "subtopic": "CI-SI 2yr",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "2-year CI\u2212SI difference on Rs. 40000 at 5% p.a.?",
    "options": [
      {
        "id": "opt-01",
        "text": "150",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-02",
        "text": "200",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-03",
        "text": "125",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-04",
        "text": "2000",
        "explanation": "Incorrect. Do not give total CI."
      },
      {
        "id": "opt-05",
        "text": "100",
        "explanation": "Correct: P(R/100)\u00b2=100."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "P(R/100)\u00b2=100.",
    "example": "Interest on Year-1 interest.",
    "examTrap": "Do not give total CI.",
    "keyTakeaway": "CI\u2212SI = P(R/100)\u00b2.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 23"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q121",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 6 days, B takes 12 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "6 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "4 days",
        "explanation": "Correct: ab/(a+b)=4 days."
      },
      {
        "id": "opt-03",
        "text": "3 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "18 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "9.0 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ab/(a+b)=4 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q122",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 10 days, B takes 15 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "8 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "12.5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "6 days",
        "explanation": "Correct: ab/(a+b)=6 days."
      },
      {
        "id": "opt-05",
        "text": "25 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ab/(a+b)=6 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q123",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 12 days, B takes 24 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "10 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "7 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "18.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "8 days",
        "explanation": "Correct: ab/(a+b)=8 days."
      },
      {
        "id": "opt-05",
        "text": "36 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ab/(a+b)=8 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q124",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 15 days, B takes 30 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "9 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "10 days",
        "explanation": "Correct: ab/(a+b)=10 days."
      },
      {
        "id": "opt-03",
        "text": "12 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "45 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "22.5 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ab/(a+b)=10 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q125",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 20 days, B takes 30 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "25.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "11 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "14 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "50 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "12 days",
        "explanation": "Correct: ab/(a+b)=12 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=12 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q126",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 8 days, B takes 24 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "32 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "16.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "8 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "6 days",
        "explanation": "Correct: ab/(a+b)=6 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=6 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q127",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 9 days, B takes 18 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "13.5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "27 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "8 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "6 days",
        "explanation": "Correct: ab/(a+b)=6 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=6 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q128",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 12 days, B takes 12 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "8 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "24 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "6 days",
        "explanation": "Correct: ab/(a+b)=6 days."
      },
      {
        "id": "opt-05",
        "text": "12.0 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ab/(a+b)=6 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q129",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 10 days, B takes 40 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "25.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "50 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "10 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "7 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "8 days",
        "explanation": "Correct: ab/(a+b)=8 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=8 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q130",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 15 days, B takes 10 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "25 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "12.5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "8 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "6 days",
        "explanation": "Correct: ab/(a+b)=6 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=6 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q131",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 18 days, B takes 36 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "11 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "12 days",
        "explanation": "Correct: ab/(a+b)=12 days."
      },
      {
        "id": "opt-03",
        "text": "27.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "54 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "14 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ab/(a+b)=12 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q132",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 20 days, B takes 20 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "9 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "20.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "40 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "10 days",
        "explanation": "Correct: ab/(a+b)=10 days."
      },
      {
        "id": "opt-05",
        "text": "12 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ab/(a+b)=10 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q133",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 30 days, B takes 60 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "19 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "45.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "20 days",
        "explanation": "Correct: ab/(a+b)=20 days."
      },
      {
        "id": "opt-04",
        "text": "22 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "90 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "ab/(a+b)=20 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q134",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 6 days, B takes 3 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "4 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "1 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "2 days",
        "explanation": "Correct: ab/(a+b)=2 days."
      },
      {
        "id": "opt-04",
        "text": "4.5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "9 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "ab/(a+b)=2 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q135",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 4 days, B takes 12 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "2 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "3 days",
        "explanation": "Correct: ab/(a+b)=3 days."
      },
      {
        "id": "opt-04",
        "text": "16 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "8.0 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "ab/(a+b)=3 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q136",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 5 days, B takes 20 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "4 days",
        "explanation": "Correct: ab/(a+b)=4 days."
      },
      {
        "id": "opt-02",
        "text": "3 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "6 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "12.5 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "25 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "ab/(a+b)=4 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q137",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 6 days, B takes 30 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "7 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "5 days",
        "explanation": "Correct: ab/(a+b)=5 days."
      },
      {
        "id": "opt-03",
        "text": "18.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "36 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "4 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ab/(a+b)=5 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q138",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 14 days, B takes 14 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "14.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "9 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "28 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "7 days",
        "explanation": "Correct: ab/(a+b)=7 days."
      },
      {
        "id": "opt-05",
        "text": "6 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ab/(a+b)=7 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q139",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 16 days, B takes 16 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "7 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "32 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-03",
        "text": "10 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "16.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "8 days",
        "explanation": "Correct: ab/(a+b)=8 days."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ab/(a+b)=8 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q140",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-combined"
    ],
    "topic": "Time & Work",
    "subtopic": "Combined",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A takes 24 days, B takes 24 days. Days together?",
    "options": [
      {
        "id": "opt-01",
        "text": "24.0 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-02",
        "text": "12 days",
        "explanation": "Correct: ab/(a+b)=12 days."
      },
      {
        "id": "opt-03",
        "text": "11 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-04",
        "text": "48 days",
        "explanation": "Incorrect. Not simple avg."
      },
      {
        "id": "opt-05",
        "text": "14 days",
        "explanation": "Incorrect. Not simple avg."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ab/(a+b)=12 days.",
    "example": "Add rates.",
    "examTrap": "Not simple avg.",
    "keyTakeaway": "Together = ab/(a+b).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q141",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 20 & 30 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "32 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "28 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "24 km/h",
        "explanation": "Correct: 2xy/(x+y)=24 km/h."
      },
      {
        "id": "opt-04",
        "text": "25.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "20 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "2xy/(x+y)=24 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q142",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 30 & 60 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "36 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "44 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "45.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "48 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "40 km/h",
        "explanation": "Correct: 2xy/(x+y)=40 km/h."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "2xy/(x+y)=40 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q143",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 40 & 60 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "50.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "52 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "56 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "48 km/h",
        "explanation": "Correct: 2xy/(x+y)=48 km/h."
      },
      {
        "id": "opt-05",
        "text": "44 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "2xy/(x+y)=48 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q144",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 20 & 60 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "40.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "34 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "30 km/h",
        "explanation": "Correct: 2xy/(x+y)=30 km/h."
      },
      {
        "id": "opt-04",
        "text": "38 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "26 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "2xy/(x+y)=30 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q145",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 30 & 45 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "40 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "32 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "44 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "37.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "36 km/h",
        "explanation": "Correct: 2xy/(x+y)=36 km/h."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "2xy/(x+y)=36 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q146",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 40 & 120 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "68 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "80.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "60 km/h",
        "explanation": "Correct: 2xy/(x+y)=60 km/h."
      },
      {
        "id": "opt-04",
        "text": "64 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "56 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "2xy/(x+y)=60 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q147",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 60 & 90 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "68 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "72 km/h",
        "explanation": "Correct: 2xy/(x+y)=72 km/h."
      },
      {
        "id": "opt-03",
        "text": "76 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "75.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "80 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "2xy/(x+y)=72 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q148",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 10 & 40 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "16 km/h",
        "explanation": "Correct: 2xy/(x+y)=16 km/h."
      },
      {
        "id": "opt-02",
        "text": "24 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "20 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "25.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "12 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "2xy/(x+y)=16 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q149",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 12 & 24 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "24 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "16 km/h",
        "explanation": "Correct: 2xy/(x+y)=16 km/h."
      },
      {
        "id": "opt-03",
        "text": "20 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "18.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "12 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "2xy/(x+y)=16 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q150",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 15 & 30 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "16 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "24 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "28 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "22.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "20 km/h",
        "explanation": "Correct: 2xy/(x+y)=20 km/h."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "2xy/(x+y)=20 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q151",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 25 & 75 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "41.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "37.5 km/h",
        "explanation": "Correct: 2xy/(x+y)=37.5 km/h."
      },
      {
        "id": "opt-03",
        "text": "33.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "50.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "45.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "2xy/(x+y)=37.5 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q152",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 50 & 75 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "64 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "68 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "60 km/h",
        "explanation": "Correct: 2xy/(x+y)=60 km/h."
      },
      {
        "id": "opt-04",
        "text": "62.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "56 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "2xy/(x+y)=60 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q153",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 20 & 80 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "40 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-02",
        "text": "50.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "28 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "32 km/h",
        "explanation": "Correct: 2xy/(x+y)=32 km/h."
      },
      {
        "id": "opt-05",
        "text": "36 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "2xy/(x+y)=32 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q154",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 45 & 90 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "60 km/h",
        "explanation": "Correct: 2xy/(x+y)=60 km/h."
      },
      {
        "id": "opt-02",
        "text": "67.5 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "68 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "56 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "64 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "2xy/(x+y)=60 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q155",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-avg-speed"
    ],
    "topic": "Time & Distance",
    "subtopic": "Avg Speed",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Equal distances at 60 & 120 km/h. Average speed?",
    "options": [
      {
        "id": "opt-01",
        "text": "80 km/h",
        "explanation": "Correct: 2xy/(x+y)=80 km/h."
      },
      {
        "id": "opt-02",
        "text": "88 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-03",
        "text": "84 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-04",
        "text": "90.0 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      },
      {
        "id": "opt-05",
        "text": "76 km/h",
        "explanation": "Incorrect. Not (x+y)/2."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "2xy/(x+y)=80 km/h.",
    "example": "Harmonic mean.",
    "examTrap": "Not (x+y)/2.",
    "keyTakeaway": "2xy/(x+y).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q156",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "100 m train at 36 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "12 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "15 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "10 s",
        "explanation": "Correct: 36\u00d75/18=10 m/s; 100/10=10 s."
      },
      {
        "id": "opt-05",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "36\u00d75/18=10 m/s; 100/10=10 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q157",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "150 m train at 36 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "20 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "22.5 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "17 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "15 s",
        "explanation": "Correct: 36\u00d75/18=10 m/s; 150/10=15 s."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "36\u00d75/18=10 m/s; 150/10=15 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q158",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "120 m train at 54 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "10 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "12.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "8 s",
        "explanation": "Correct: 54\u00d75/18=15 m/s; 120/15=8 s."
      },
      {
        "id": "opt-04",
        "text": "6 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "54\u00d75/18=15 m/s; 120/15=8 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q159",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "180 m train at 54 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "17 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "10 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "18.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "12 s",
        "explanation": "Correct: 54\u00d75/18=15 m/s; 180/15=12 s."
      },
      {
        "id": "opt-05",
        "text": "14 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "54\u00d75/18=15 m/s; 180/15=12 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q160",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "200 m train at 72 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "10 s",
        "explanation": "Correct: 72\u00d75/18=20 m/s; 200/20=10 s."
      },
      {
        "id": "opt-03",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "15 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "12 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "72\u00d75/18=20 m/s; 200/20=10 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q161",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "300 m train at 72 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "20 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "22.5 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "15 s",
        "explanation": "Correct: 72\u00d75/18=20 m/s; 300/20=15 s."
      },
      {
        "id": "opt-04",
        "text": "17 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "72\u00d75/18=20 m/s; 300/20=15 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q162",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "250 m train at 90 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "12 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "15 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "10 s",
        "explanation": "Correct: 90\u00d75/18=25 m/s; 250/25=10 s."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "90\u00d75/18=25 m/s; 250/25=10 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q163",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "150 m train at 90 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "4 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "6 s",
        "explanation": "Correct: 90\u00d75/18=25 m/s; 150/25=6 s."
      },
      {
        "id": "opt-03",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "9.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "90\u00d75/18=25 m/s; 150/25=6 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q164",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "300 m train at 108 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "12 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "15 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "10 s",
        "explanation": "Correct: 108\u00d75/18=30 m/s; 300/30=10 s."
      },
      {
        "id": "opt-04",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "108\u00d75/18=30 m/s; 300/30=10 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q165",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "240 m train at 108 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "12.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "10 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "6 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "8 s",
        "explanation": "Correct: 108\u00d75/18=30 m/s; 240/30=8 s."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "108\u00d75/18=30 m/s; 240/30=8 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q166",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "50 m train at 18 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "11 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "15 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "10 s",
        "explanation": "Correct: 18\u00d75/18=5 m/s; 50/5=10 s."
      },
      {
        "id": "opt-04",
        "text": "8 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "12 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "18\u00d75/18=5 m/s; 50/5=10 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q167",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "200 m train at 36 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "22 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "30.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "20 s",
        "explanation": "Correct: 36\u00d75/18=10 m/s; 200/10=20 s."
      },
      {
        "id": "opt-04",
        "text": "18 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "25 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "36\u00d75/18=10 m/s; 200/10=20 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q168",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "300 m train at 54 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "30.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "20 s",
        "explanation": "Correct: 54\u00d75/18=15 m/s; 300/15=20 s."
      },
      {
        "id": "opt-03",
        "text": "25 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "18 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "22 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "54\u00d75/18=15 m/s; 300/15=20 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q169",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "160 m train at 72 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "12.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "6 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "8 s",
        "explanation": "Correct: 72\u00d75/18=20 m/s; 160/20=8 s."
      },
      {
        "id": "opt-04",
        "text": "10 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "72\u00d75/18=20 m/s; 160/20=8 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q170",
    "subjectId": "apt",
    "moduleId": "apt-m4",
    "topicIds": [
      "apt-m4"
    ],
    "subtopicIds": [
      "apt-m4-pole-crossing"
    ],
    "topic": "Problems on Trains",
    "subtopic": "Pole Crossing",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "200 m train at 90 km/h crosses a pole in?",
    "options": [
      {
        "id": "opt-01",
        "text": "6 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-02",
        "text": "10 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-03",
        "text": "12.0 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-04",
        "text": "13 s",
        "explanation": "Incorrect. Multiply by 5/18."
      },
      {
        "id": "opt-05",
        "text": "8 s",
        "explanation": "Correct: 90\u00d75/18=25 m/s; 200/25=8 s."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "90\u00d75/18=25 m/s; 200/25=8 s.",
    "example": "Convert km/h to m/s.",
    "examTrap": "Multiply by 5/18.",
    "keyTakeaway": "Time=L/Speed.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 20"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q171",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 12 and 18.",
    "options": [
      {
        "id": "opt-01",
        "text": "54",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "48",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "216",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "36",
        "explanation": "Correct: LCM(12,18)=36."
      },
      {
        "id": "opt-05",
        "text": "6",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(12,18)=36.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q172",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 15 and 20.",
    "options": [
      {
        "id": "opt-01",
        "text": "80",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "5",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "60",
        "explanation": "Correct: LCM(15,20)=60."
      },
      {
        "id": "opt-04",
        "text": "300",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "75",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "LCM(15,20)=60.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q173",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 18 and 24.",
    "options": [
      {
        "id": "opt-01",
        "text": "432",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "96",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "90",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "72",
        "explanation": "Correct: LCM(18,24)=72."
      },
      {
        "id": "opt-05",
        "text": "6",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(18,24)=72.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q174",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 24 and 36.",
    "options": [
      {
        "id": "opt-01",
        "text": "864",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "72",
        "explanation": "Correct: LCM(24,36)=72."
      },
      {
        "id": "opt-03",
        "text": "96",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "12",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "108",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "LCM(24,36)=72.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q175",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 14 and 21.",
    "options": [
      {
        "id": "opt-01",
        "text": "42",
        "explanation": "Correct: LCM(14,21)=42."
      },
      {
        "id": "opt-02",
        "text": "7",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "56",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "294",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "63",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(14,21)=42.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q176",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 16 and 24.",
    "options": [
      {
        "id": "opt-01",
        "text": "48",
        "explanation": "Correct: LCM(16,24)=48."
      },
      {
        "id": "opt-02",
        "text": "384",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "8",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "72",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "64",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(16,24)=48.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q177",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 20 and 30.",
    "options": [
      {
        "id": "opt-01",
        "text": "90",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "600",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "60",
        "explanation": "Correct: LCM(20,30)=60."
      },
      {
        "id": "opt-04",
        "text": "80",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "10",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "LCM(20,30)=60.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q178",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 25 and 35.",
    "options": [
      {
        "id": "opt-01",
        "text": "210",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "875",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "200",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "175",
        "explanation": "Correct: LCM(25,35)=175."
      },
      {
        "id": "opt-05",
        "text": "5",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(25,35)=175.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q179",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 28 and 42.",
    "options": [
      {
        "id": "opt-01",
        "text": "84",
        "explanation": "Correct: LCM(28,42)=84."
      },
      {
        "id": "opt-02",
        "text": "14",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "112",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "1176",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "126",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(28,42)=84.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q180",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 30 and 45.",
    "options": [
      {
        "id": "opt-01",
        "text": "120",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "135",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "15",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "90",
        "explanation": "Correct: LCM(30,45)=90."
      },
      {
        "id": "opt-05",
        "text": "1350",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(30,45)=90.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q181",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 36 and 48.",
    "options": [
      {
        "id": "opt-01",
        "text": "12",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "192",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "1728",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "180",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "144",
        "explanation": "Correct: LCM(36,48)=144."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "LCM(36,48)=144.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q182",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 40 and 60.",
    "options": [
      {
        "id": "opt-01",
        "text": "160",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "20",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "180",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "2400",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "120",
        "explanation": "Correct: LCM(40,60)=120."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "LCM(40,60)=120.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q183",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 8 and 12.",
    "options": [
      {
        "id": "opt-01",
        "text": "24",
        "explanation": "Correct: LCM(8,12)=24."
      },
      {
        "id": "opt-02",
        "text": "36",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "4",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "96",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "32",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(8,12)=24.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q184",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 9 and 15.",
    "options": [
      {
        "id": "opt-01",
        "text": "60",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "3",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "54",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "45",
        "explanation": "Correct: LCM(9,15)=45."
      },
      {
        "id": "opt-05",
        "text": "135",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(9,15)=45.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q185",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 10 and 25.",
    "options": [
      {
        "id": "opt-01",
        "text": "250",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "50",
        "explanation": "Correct: LCM(10,25)=50."
      },
      {
        "id": "opt-03",
        "text": "5",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "60",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "75",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "LCM(10,25)=50.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q186",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 12 and 16.",
    "options": [
      {
        "id": "opt-01",
        "text": "48",
        "explanation": "Correct: LCM(12,16)=48."
      },
      {
        "id": "opt-02",
        "text": "64",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "192",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "60",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "4",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(12,16)=48.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q187",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 18 and 30.",
    "options": [
      {
        "id": "opt-01",
        "text": "90",
        "explanation": "Correct: LCM(18,30)=90."
      },
      {
        "id": "opt-02",
        "text": "6",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "540",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "120",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "108",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LCM(18,30)=90.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q188",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 24 and 32.",
    "options": [
      {
        "id": "opt-01",
        "text": "768",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "8",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "128",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "96",
        "explanation": "Correct: LCM(24,32)=96."
      },
      {
        "id": "opt-05",
        "text": "120",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "LCM(24,32)=96.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q189",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 21 and 28.",
    "options": [
      {
        "id": "opt-01",
        "text": "588",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "84",
        "explanation": "Correct: LCM(21,28)=84."
      },
      {
        "id": "opt-03",
        "text": "105",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-04",
        "text": "112",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "7",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "LCM(21,28)=84.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q190",
    "subjectId": "apt",
    "moduleId": "apt-m1",
    "topicIds": [
      "apt-m1"
    ],
    "subtopicIds": [
      "apt-m1-lcm"
    ],
    "topic": "HCF & LCM",
    "subtopic": "LCM",
    "difficulty": "Easy",
    "questionType": "Numerical",
    "question": "Find the LCM of 32 and 48.",
    "options": [
      {
        "id": "opt-01",
        "text": "16",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-02",
        "text": "1536",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-03",
        "text": "96",
        "explanation": "Correct: LCM(32,48)=96."
      },
      {
        "id": "opt-04",
        "text": "144",
        "explanation": "Incorrect. LCM != HCF."
      },
      {
        "id": "opt-05",
        "text": "128",
        "explanation": "Incorrect. LCM != HCF."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "LCM(32,48)=96.",
    "example": "Highest prime powers.",
    "examTrap": "LCM != HCF.",
    "keyTakeaway": "ab = HCF\u00d7LCM.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q191",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 1:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "15\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "45\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "30\u00b0",
        "explanation": "Correct: |30\u00d71\u22125.5\u00d70| -> 30\u00b0."
      },
      {
        "id": "opt-05",
        "text": "60\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "|30\u00d71\u22125.5\u00d70| -> 30\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q192",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 2:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "90\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "45\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "60\u00b0",
        "explanation": "Correct: |30\u00d72\u22125.5\u00d70| -> 60\u00b0."
      },
      {
        "id": "opt-04",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "105\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "|30\u00d72\u22125.5\u00d70| -> 60\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q193",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 2:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "120\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "105\u00b0",
        "explanation": "Correct: |30\u00d72\u22125.5\u00d730| -> 105\u00b0."
      },
      {
        "id": "opt-03",
        "text": "150\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "90\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "|30\u00d72\u22125.5\u00d730| -> 105\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q194",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 3:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "120\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "105\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "90\u00b0",
        "explanation": "Correct: |30\u00d73\u22125.5\u00d70| -> 90\u00b0."
      },
      {
        "id": "opt-04",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "|30\u00d73\u22125.5\u00d70| -> 90\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q195",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 3:20?",
    "options": [
      {
        "id": "opt-01",
        "text": "50\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "35\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "5\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "65\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "20\u00b0",
        "explanation": "Correct: |30\u00d73\u22125.5\u00d720| -> 20\u00b0."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "|30\u00d73\u22125.5\u00d720| -> 20\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q196",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 4:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "120\u00b0",
        "explanation": "Correct: |30\u00d74\u22125.5\u00d70| -> 120\u00b0."
      },
      {
        "id": "opt-02",
        "text": "150\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "165\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "105\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "|30\u00d74\u22125.5\u00d70| -> 120\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q197",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 4:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "60\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "45\u00b0",
        "explanation": "Correct: |30\u00d74\u22125.5\u00d730| -> 45\u00b0."
      },
      {
        "id": "opt-04",
        "text": "90\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "30\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "|30\u00d74\u22125.5\u00d730| -> 45\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q198",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 5:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "165\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "151\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "180\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "150\u00b0",
        "explanation": "Correct: |30\u00d75\u22125.5\u00d70| -> 150\u00b0."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "|30\u00d75\u22125.5\u00d70| -> 150\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q199",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 5:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "15\u00b0",
        "explanation": "Correct: |30\u00d75\u22125.5\u00d730| -> 15\u00b0."
      },
      {
        "id": "opt-02",
        "text": "30\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "45\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "0\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "60\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "|30\u00d75\u22125.5\u00d730| -> 15\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q200",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 6:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "60\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "0\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "45\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "15\u00b0",
        "explanation": "Correct: |30\u00d76\u22125.5\u00d730| -> 15\u00b0."
      },
      {
        "id": "opt-05",
        "text": "30\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "|30\u00d76\u22125.5\u00d730| -> 15\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q201",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 7:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "60\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "90\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "30\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "45\u00b0",
        "explanation": "Correct: |30\u00d77\u22125.5\u00d730| -> 45\u00b0."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "|30\u00d77\u22125.5\u00d730| -> 45\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q202",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 8:20?",
    "options": [
      {
        "id": "opt-01",
        "text": "175\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "130\u00b0",
        "explanation": "Correct: |30\u00d78\u22125.5\u00d720| -> 130\u00b0."
      },
      {
        "id": "opt-03",
        "text": "145\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "115\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "160\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "|30\u00d78\u22125.5\u00d720| -> 130\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q203",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 9:00?",
    "options": [
      {
        "id": "opt-01",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "90\u00b0",
        "explanation": "Correct: |30\u00d79\u22125.5\u00d70| -> 90\u00b0."
      },
      {
        "id": "opt-03",
        "text": "75\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "105\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "120\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "|30\u00d79\u22125.5\u00d70| -> 90\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q204",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 9:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "120\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "90\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "105\u00b0",
        "explanation": "Correct: |30\u00d79\u22125.5\u00d730| -> 105\u00b0."
      },
      {
        "id": "opt-04",
        "text": "150\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-05",
        "text": "135\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "|30\u00d79\u22125.5\u00d730| -> 105\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q205",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-angle"
    ],
    "topic": "Clocks",
    "subtopic": "Angle",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Smaller angle between clock hands at 10:30?",
    "options": [
      {
        "id": "opt-01",
        "text": "150\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-02",
        "text": "120\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-03",
        "text": "180\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      },
      {
        "id": "opt-04",
        "text": "135\u00b0",
        "explanation": "Correct: |30\u00d710\u22125.5\u00d730| -> 135\u00b0."
      },
      {
        "id": "opt-05",
        "text": "165\u00b0",
        "explanation": "Incorrect. Subtract from 360\u00b0 if >180\u00b0."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "|30\u00d710\u22125.5\u00d730| -> 135\u00b0.",
    "example": "Hour hand moves 0.5\u00b0/min.",
    "examTrap": "Subtract from 360\u00b0 if >180\u00b0.",
    "keyTakeaway": "|30H\u22125.5M|.",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 28"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q206",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 5 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "10 ways",
        "explanation": "Correct: C(5,2)=10."
      },
      {
        "id": "opt-02",
        "text": "15 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "5 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "11 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "20 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "C(5,2)=10.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q207",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 3 from 5 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "20 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "5 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "60 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "10 ways",
        "explanation": "Correct: C(5,3)=10."
      },
      {
        "id": "opt-05",
        "text": "15 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "C(5,3)=10.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q208",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 6 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "16 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "20 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "15 ways",
        "explanation": "Correct: C(6,2)=15."
      },
      {
        "id": "opt-04",
        "text": "10 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "30 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "C(6,2)=15.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q209",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 3 from 6 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "120 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "25 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "15 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "20 ways",
        "explanation": "Correct: C(6,3)=20."
      },
      {
        "id": "opt-05",
        "text": "40 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "C(6,3)=20.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q210",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 7 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "26 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "16 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "22 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "21 ways",
        "explanation": "Correct: C(7,2)=21."
      },
      {
        "id": "opt-05",
        "text": "42 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "C(7,2)=21.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q211",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 3 from 7 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "70 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "30 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "40 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "210 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "35 ways",
        "explanation": "Correct: C(7,3)=35."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "C(7,3)=35.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q212",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 8 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "29 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "28 ways",
        "explanation": "Correct: C(8,2)=28."
      },
      {
        "id": "opt-03",
        "text": "33 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "23 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "56 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "C(8,2)=28.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q213",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 3 from 8 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "56 ways",
        "explanation": "Correct: C(8,3)=56."
      },
      {
        "id": "opt-02",
        "text": "51 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "336 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "112 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "61 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "C(8,3)=56.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q214",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 9 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "36 ways",
        "explanation": "Correct: C(9,2)=36."
      },
      {
        "id": "opt-02",
        "text": "31 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "37 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "72 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "41 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "C(9,2)=36.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q215",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 10 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "40 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "46 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "90 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "45 ways",
        "explanation": "Correct: C(10,2)=45."
      },
      {
        "id": "opt-05",
        "text": "50 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "C(10,2)=45.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q216",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 3 from 10 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "125 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "240 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "115 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "720 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "120 ways",
        "explanation": "Correct: C(10,3)=120."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "C(10,3)=120.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q217",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 2 from 4 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "1 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "7 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "6 ways",
        "explanation": "Correct: C(4,2)=6."
      },
      {
        "id": "opt-04",
        "text": "12 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "11 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "C(4,2)=6.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q218",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 4 from 6 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "360 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "30 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "20 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "15 ways",
        "explanation": "Correct: C(6,4)=15."
      },
      {
        "id": "opt-05",
        "text": "10 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "C(6,4)=15.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q219",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 4 from 7 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "840 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "40 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "35 ways",
        "explanation": "Correct: C(7,4)=35."
      },
      {
        "id": "opt-04",
        "text": "70 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "30 ways",
        "explanation": "Incorrect. Not nPr."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "C(7,4)=35.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "APT-Q220",
    "subjectId": "apt",
    "moduleId": "apt-m7",
    "topicIds": [
      "apt-m7"
    ],
    "subtopicIds": [
      "apt-m7-combinations"
    ],
    "topic": "P & C",
    "subtopic": "Combinations",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "Ways to choose 4 from 8 items (order irrelevant)?",
    "options": [
      {
        "id": "opt-01",
        "text": "75 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-02",
        "text": "140 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-03",
        "text": "1680 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-04",
        "text": "65 ways",
        "explanation": "Incorrect. Not nPr."
      },
      {
        "id": "opt-05",
        "text": "70 ways",
        "explanation": "Correct: C(8,4)=70."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "C(8,4)=70.",
    "example": "Combination ignores order.",
    "examTrap": "Not nPr.",
    "keyTakeaway": "nCr = n!/(r!(n-r)!).",
    "sourceReferences": [
      "R.S. Aggarwal, Ch. 30"
    ],
    "verificationStatus": "reviewed"
  }
];
