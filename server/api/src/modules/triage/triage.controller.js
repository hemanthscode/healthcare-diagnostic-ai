const { getInitialQuestions, addAnswerAndMaybeUpdateStatus, getTriageState } =
  require('./triage.service');

async function getQuestions(req, res, next) {
  try {
    const { mcpId } = req.params;
    const state = await getTriageState(mcpId);
    return res.json(state);
  } catch (err) {
    return next(err);
  }
}

async function submitAnswer(req, res, next) {
  try {
    const { mcpId } = req.params;
    const { question, answer } = req.body;
    const actorId = req.user.id;

    const updatedMcp = await addAnswerAndMaybeUpdateStatus(mcpId, {
      question,
      answer,
      actorId,
    });

    return res.json(updatedMcp);
  } catch (err) {
    return next(err);
  }
}

async function getInitial(req, res, next) {
  try {
    const questions = getInitialQuestions();
    return res.json({ questions });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getQuestions,
  submitAnswer,
  getInitial,
};
