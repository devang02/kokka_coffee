import {getCliClient} from 'sanity/cli'
import {defaults} from '../shared/content'
const client=getCliClient({apiVersion:'2026-01-01'})
await client.createIfNotExists({_id:'kokkaSite',_type:'kokkaSite',...defaults})
console.log('Kokka Coffee defaults ready. Existing content was not overwritten.')
