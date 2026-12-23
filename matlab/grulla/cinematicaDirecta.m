function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% Grulla (d1 400, d2 250, d3 150). R P P R R, brazo cilindrico con muneca de dos giros
d1 = 400; d2 = 250; d3 = 150;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);
q4 = articulaciones(4); q5 = articulaciones(5);

% DH (theta, d, a, alpha)
A01 = rotaZ(q1)    * tras(0,0,d1)    * tras(0,0,0) * rotaX(0);
A12 = rotaZ(90)    * tras(0,0,q2)    * tras(0,0,0) * rotaX(90);
A23 = rotaZ(90)    * tras(0,0,q3+d2) * tras(0,0,0) * rotaX(90);
A34 = rotaZ(q4+90) * tras(0,0,0)     * tras(0,0,0) * rotaX(-90);
A45 = rotaZ(q5)    * tras(0,0,d3)    * tras(0,0,0) * rotaX(0);

T = cell(1,5);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;

posicionTCP = T{5}(1:3,4);
orientacionEulerTCP = rot2euler(T{5}(1:3,1:3));
puntoMunyeca = [T{4}(1:3,4); 1];          % centro de la muneca
end
