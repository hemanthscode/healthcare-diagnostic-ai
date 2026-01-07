const { appendTriageQuestion, getContextById } = require('../mcp/mcp.service');
const { updateStatusFromMcp } = require('../case/case.service');

function getInitialQuestions() {
  return [
    'When did the symptoms start?',
    'Is the pain constant or intermittent?',
    'Do you have shortness of breath?',
    'Do you feel dizzy or lightheaded?',
  ];
}

function computeSeverityFromAnswers(answers) {
  const yesCount = answers.filter((a) => a.answer && a.answer.toLowerCase().includes('yes')).length;
  if (yesCount >= 3) return 'high';
  if (yesCount >= 1) return 'medium';
  return 'low';
}

async function addAnswerAndMaybeUpdateStatus(mcpId, { question, answer, actorId }) {
  const mcp = await appendTriageQuestion(mcpId, { question, answer, actorId });

  const severity = computeSeverityFromAnswers(mcp.symptoms.triageQuestions);

  if (severity === 'high') {
    mcp.status = 'diagnostics';
    await mcp.save();
    await updateStatusFromMcp(mcp);
  }

  return mcp;
}

async function getTriageState(mcpId) {
  const mcp = await getContextById(mcpId);
  return {
    questions: getInitialQuestions(),
    givenAnswers: mcp.symptoms.triageQuestions,
  };
}

module.exports = {
  getInitialQuestions,
  addAnswerAndMaybeUpdateStatus,
  getTriageState,
};
