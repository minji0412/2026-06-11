console.log("연결 성공!");
function getGrade(getGrade) {
  if (getGrade >= 90) {
    return "A";
  } else if (getGrade >= 80) {
    return "B";
  } else if (getGrade >= 70) {
    return "C";
  } else if (getGrade >= 60) {
    return "D";
  } else {
    return "F";
  }
}
function isPassed(score) {
  if (score >= 60) {
    console.log("true");
  } else {
    console.log("flase");
  }
}
function getAverage(scores) {
  let total = 0;

  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}
//합격점수만모으기>
function getPassed(scores) {
  const getPassedScores = scores.filter((score) => {
    return score >= 60;
  });
  return getPassedScores;
}
//점수 설명 문장 만들기//
function getScoreMessages(scores) {
  const scoreMessages = scores.map(
    (score) => score + "점은" + getGrade(score) + "등급입니다.",
  );
  return scoreMessages;
}

//전체 리포트 출력하기//
function printScoreReport(scores) {
  scores.forEach((score) => {
    const result = score >= 60 ? "합격" : "불합격";
    console.log(score + "점:" + getGrade(score) + "등급," + result);
  });
}

//최종 요약 출력하기//
function printSummary(scores) {
  console.log("평균 점수:", getAverage(scores));
  console.log("합격 점수:", getPassed(scores));
  console.log("점수 설명:", getScoreMessages(scores));
}

function printNamedScoreReport(names, scores) {
  scores.forEach((score, index) => {
    const result = score >= 60 ? "합격" : "불합격";
    console.log(
      names[index] + ":" + score + "점," + getGrade(score) + "등급," + result,
    );
    console.log(
      names[index] + score + "점은" + getGrade(score) + "등급입니다.",
    );
  });
}
