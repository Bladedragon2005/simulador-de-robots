function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Antropomorfico (l1 100, l2 300, l3 200, l4 50). 6 de revolucion.
l1 = 100; l2 = 300; l3 = 200; l4 = 50;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);
q4 = articulaciones(4); q5 = articulaciones(5); q6 = articulaciones(6);

% DH (theta, d, a, alpha)
A01 = rotaZ(q1)    * trans(0,0,l1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q2+90) * trans(0,0,0)  * trans(l2,0,0) * rotaX(0);
A23 = rotaZ(q3)    * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A34 = rotaZ(q4)    * trans(0,0,l3) * trans(0,0,0)  * rotaX(-90);
A45 = rotaZ(q5)    * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A56 = rotaZ(q6)    * trans(0,0,l4) * trans(0,0,0)  * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));   % oficial: 1x3 en grados
puntoMunyeca = [T{5}(1:3,4); 1];                  % centro de la muneca, 4x1
end
