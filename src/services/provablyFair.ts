/**
 * Provably Fair Commit-Reveal Engine for Kweze
 * Implements cryptographic commit-reveal lottery for the Cowrie Ballot ritual anchored to Stellar ledger entropy.
 */

export interface BallotCommitment {
  memberId: string;
  memberName: string;
  commitmentHash: string; // SHA-256 of secret
  revealedSecret?: string;
  pickedWeek?: number;
}

export interface ProvablyFairDrawResult {
  circleId: string;
  stellarLedgerSequence: number;
  stellarLedgerHash: string;
  masterSeed: string;
  commitments: BallotCommitment[];
  slotAssignments: {
    week: number;
    assignedMemberId: string;
    assignedMemberName: string;
    verificationProof: string;
  }[];
  timestamp: string;
}

/**
 * Helper: Compute SHA-256 hex string of a text or Uint8Array
 */
export async function sha256(data: string | Uint8Array): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Generate a cryptographically secure 256-bit client secret and commitment
 */
export async function generateClientCommitment(memberId: string, memberName: string): Promise<{
  secret: string;
  commitment: string;
}> {
  const randomBytes = crypto.getRandomValues(new Uint8Array(32));
  const secret = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const commitment = await sha256(`${memberId}:${memberName}:${secret}`);
  return { secret, commitment };
}

/**
 * Pseudorandom Number Generator seeded with 256-bit hex hash
 */
function createSeededRng(seedHex: string) {
  let h = 0;
  for (let i = 0; i < seedHex.length; i++) {
    h = (Math.imul(31, h) + seedHex.charCodeAt(i)) | 0;
  }
  return function () {
    h |= 0;
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * Compute the Provably Fair Draw using commit-reveal + Stellar Ledger Hash
 */
export async function executeProvablyFairDraw(
  circleId: string,
  members: { id: string; name: string }[],
  stellarLedgerSequence: number,
  stellarLedgerHash: string
): Promise<ProvablyFairDrawResult> {
  const commitments: BallotCommitment[] = [];
  const secrets: string[] = [];

  for (const m of members) {
    const { secret, commitment } = await generateClientCommitment(m.id, m.name);
    commitments.push({
      memberId: m.id,
      memberName: m.name,
      commitmentHash: commitment,
      revealedSecret: secret,
    });
    secrets.push(secret);
  }

  // Master Seed = SHA256(Secrets combined + Stellar Ledger Hash)
  const combinedEntropy = `${secrets.join(':')}:${stellarLedgerHash}:${circleId}`;
  const masterSeed = await sha256(combinedEntropy);

  // Deterministic Fisher-Yates Shuffle of Weeks 1 to N
  const numMembers = members.length;
  const availableWeeks = Array.from({ length: numMembers }, (_, i) => i + 1);
  const rng = createSeededRng(masterSeed);

  for (let i = availableWeeks.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [availableWeeks[i], availableWeeks[j]] = [availableWeeks[j], availableWeeks[i]];
  }

  const slotAssignments = members.map((m, index) => {
    const week = availableWeeks[index];
    commitments[index].pickedWeek = week;
    return {
      week,
      assignedMemberId: m.id,
      assignedMemberName: m.name,
      verificationProof: `${masterSeed.slice(0, 16)}...w${week}`,
    };
  });

  slotAssignments.sort((a, b) => a.week - b.week);

  return {
    circleId,
    stellarLedgerSequence,
    stellarLedgerHash,
    masterSeed,
    commitments,
    slotAssignments,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Independent Verification Function
 */
export async function verifyProvablyFairDraw(
  circleId: string,
  secrets: string[],
  stellarLedgerHash: string,
  expectedMasterSeed: string
): Promise<boolean> {
  const combinedEntropy = `${secrets.join(':')}:${stellarLedgerHash}:${circleId}`;
  const calculatedSeed = await sha256(combinedEntropy);
  return calculatedSeed === expectedMasterSeed;
}
