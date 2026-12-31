const assert=require('node:assert/strict'),fs=require('node:fs');
const nodes={},document={getElementById:id=>nodes[id]??={value:'',reset(){},replaceChildren(){}},querySelectorAll:()=>[]};
const code=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
eval(code+`
(async()=>{
 $('demo').onclick();assert.equal(rows.length,5);
 $('q').value='twin';draw();assert.equal($('count').textContent,'1 / 5');
 await change(null,{name:'<img>',status:'已上线'});assert.equal(rows.length,6);
 assert.ok($('list').innerHTML.includes('&lt;img&gt;'));assert.equal(safe('javascript:alert(1)'),false);
 let id=rows[0].id;await change(id,{name:'edited'});assert.equal(rows[0].name,'edited');
 await change(id);assert.equal(rows.length,5);
 let calls=[];global.fetch=async(url,o)=>{assert.ok(url.startsWith(base+'/rest/v1/projects'));assert.equal(o.headers.Authorization,'Bearer test');calls.push(o.method);return Response.json(o.method==='GET'?[]:[{id:'1',...JSON.parse(o.body||'{}')}])};
 session={access_token:'test',expires_at:Infinity};await load();await change(null,{name:'demo'});await change('1',{name:'edit'});await change('1');assert.deepEqual(calls,['GET','POST','PATCH','DELETE']);assert.equal(rows.length,0);
 console.log('PASS demo, filters, escaping, URL validation, mocked REST CRUD')
})()`)