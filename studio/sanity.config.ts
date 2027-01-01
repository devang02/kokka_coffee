import {defineConfig,defineType,defineField} from 'sanity'
import {structureTool} from 'sanity/structure'
import {projectId,dataset} from './project'
import {defaults,fields} from '../shared/content'
const long = new Set(['storyBody','rooftopBody','visitBody','address','hours'])
const schema=defineType({name:'kokkaSite',title:'Website content',type:'document',fields:fields.map(([name,title])=>defineField({name,title,type:long.has(name)?'text':'string'})),initialValue:defaults})
export default defineConfig({
 name:'default',title:'Kokka Coffee',projectId:projectId||'not-set',dataset,
 plugins:[structureTool({structure:S=>S.list().title('Kokka Coffee').items([S.listItem().title('Website content').child(S.document().schemaType('kokkaSite').documentId('kokkaSite'))])})],
 schema:{types:[schema],templates:[]},
 document:{newDocumentOptions:()=>[],actions:(prev)=>prev.filter(({action})=>action && ['publish','discardChanges','restore'].includes(action))}
})
