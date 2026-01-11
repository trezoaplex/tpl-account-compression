import * as beet from '@trezoaplex-foundation/beet';
import * as beetTrezoa from '@trezoaplex-foundation/beet-trezoa';
import { PublicKey } from '@trezoa/web3.js';

import { Path, pathBeetFactory } from './Path';

/**
 * ChangeLog information necessary for deserializing an on-chain ConcurrentMerkleTree
 * @private
 */
export type ChangeLogInternal = {
    // u32
    _padding: number;
    index: number;
    pathNodes: PublicKey[];
    root: PublicKey; // u32
};

const changeLogBeetFactory = (maxDepth: number) => {
    return new beet.BeetArgsStruct<ChangeLogInternal>(
        [
            ['root', beetTrezoa.publicKey],
            ['pathNodes', beet.uniformFixedSizeArray(beetTrezoa.publicKey, maxDepth)],
            ['index', beet.u32],
            ['_padding', beet.u32],
        ],
        'ChangeLog',
    );
};

/**
 * ConcurrentMerkleTree fields necessary for deserializing an on-chain ConcurrentMerkleTree
 */
export type ConcurrentMerkleTree = {
    // u64
    activeIndex: beet.bignum;
    // u64
    bufferSize: beet.bignum;
    // u64
    changeLogs: ChangeLogInternal[];
    rightMostPath: Path;
    sequenceNumber: beet.bignum;
};

/**
 * Factory function for generating a `beet` that can deserialize
 * an on-chain {@link ConcurrentMerkleTree}
 *
 * @param maxDepth
 * @param maxBufferSize
 * @returns
 */
export const concurrentMerkleTreeBeetFactory = (maxDepth: number, maxBufferSize: number) => {
    return new beet.BeetArgsStruct<ConcurrentMerkleTree>(
        [
            ['sequenceNumber', beet.u64],
            ['activeIndex', beet.u64],
            ['bufferSize', beet.u64],
            ['changeLogs', beet.uniformFixedSizeArray(changeLogBeetFactory(maxDepth), maxBufferSize)],
            ['rightMostPath', pathBeetFactory(maxDepth)],
        ],
        'ConcurrentMerkleTree',
    );
};
