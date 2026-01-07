function addAuditEntry(mcp, { action, actorId, actorRole, details }) {
  mcp.auditTrail.push({
    action,
    actorId,
    actorRole,
    details,
  });
}

module.exports = {
  addAuditEntry,
};
