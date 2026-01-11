import * as beet from '@trezoaplex-foundation/beet';
import * as beetTrezoa from '@trezoaplex-foundation/beet-trezoa';
import { PublicKey } from '@trezoa/web3.js';

/**
 * Canopy fields necessary for deserializing an on-chain Path
 * used in an {@link ConcurrentMerkleTree}
 */
export type Path = {
    // u32
    _padding: number;
    index: number;
    leaf: PublicKey;
    proof: PublicKey[]; // u32
};

/**
 * Factory function for generating a `beet` that can deserialize
 * an on-chain {@link Path}
 *
 * @param maxDepth
 * @returns
 */
export const pathBeetFactory = (maxDepth: number) => {
    return new beet.BeetArgsStruct<Path>(
        [
            ['proof', beet.uniformFixedSizeArray(beetTrezoa.publicKey, maxDepth)],
            ['leaf', beetTrezoa.publicKey],
            ['index', beet.u32],
            ['_padding', beet.u32],
        ],
        'Path',
    );
};
