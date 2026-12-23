function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
L1=400; L2=50; L3=300; L4=100;
q1=articulaciones(1); q2=articulaciones(2);
q3=articulaciones(3); q4=articulaciones(4);

% rotaZ(theta) * tras(0,0,d) * tras(a,0,0) * rotaX(alpha)
A01 = rotaZ(q1-90)*tras(0,0,0)    *tras(-L1,0,0)*rotaX(0);
A12 = rotaZ(q2)   *tras(0,0,0)    *tras(-L2,0,0)*rotaX(0);
A23 = rotaZ(90)   *tras(0,0,q3)   *tras(L3,0,0) *rotaX(0);
A34 = rotaZ(q4)   *tras(0,0,0)    *tras(L4,0,0)*rotaX(0);

T = cell(1,4);
T{1} = A01;
T{2} = T{1}*A12;
T{3} = T{2}*A23;
T{4} = T{3}*A34;

posicionTCP = T{4}(1:3,4);
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));
puntoMunyeca = [T{3}(1:3,4); 1];
end
