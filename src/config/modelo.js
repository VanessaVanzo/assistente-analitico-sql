
import 'dotenv/config';
import { ChatOpenRouter } from '@langchain/openrouter';

export const modelo = new ChatOpenRouter({
    model: 'openrouter/free',
    temperature: 0
});
