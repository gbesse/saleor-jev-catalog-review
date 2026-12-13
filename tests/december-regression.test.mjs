import test from 'node:test';
import assert from 'node:assert/strict';
import {decide} from '../decision.mjs';
test('budget applies to UTF-8 and refuses excess before network calls',async()=>{
 await assert.rejects(decide('é'.repeat(8001),'fixture',{fetcher(){assert.fail('provider called');}}),/Text too large/);
});
