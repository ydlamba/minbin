export interface State {
  input: string;
  tool: string;
}

export const DEFAULT_STATE: State = {
  input: null,
  tool: null,
};

export const TOOL_DESCRIPTIONS: { [key: string]: string } = {
  md5: 'Message-Digest Algorithm 5, a 128-bit (16-byte) cryptographic hash function.',
  sha1: 'Secure Hash Algorithm 1, a 160-bit (20-byte) cryptographic hash function.',
  sha256: 'Secure Hash Algorithm 256, a 256-bit (32-byte) cryptographic hash function.',
  ripemd160: 'RACE Integrity Primitive Evaluation Message Digest, a 160-bit (20-byte) cryptographic hash function.',
};
