import json,os
os.makedirs('winres',exist_ok=True)
for a in('icono.ico',):open('winres/'+a,'wb').write(open(a,'rb').read())
v={"FileDescription":"Simulador de robots","ProductName":"Simulador de robots","OriginalFilename":"SimuladorRobots.exe","InternalName":"SimuladorRobots","FileVersion":"1.0.0.0","ProductVersion":"1.0.0.0","Comments":"Imitación de robEval para practicar. No es el programa oficial."}
json.dump({"RT_GROUP_ICON":{"APP":{"0000":"icono.ico"}},"RT_MANIFEST":{"#1":{"0409":{"identity":{"name":"SimuladorRobots","version":"1.0.0.0"},"description":"Simulador de robots","minimum-os":"win10","execution-level":"as invoker","dpi-awareness":"system","use-common-controls-v6":True}}},"RT_VERSION":{"#1":{"0000":{"fixed":{"file_version":"1.0.0.0","product_version":"1.0.0.0"},"info":{"0C0A":v}}}}},open('winres/winres.json','w'),ensure_ascii=False)
