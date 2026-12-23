function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio4 (l1 400, l2 300, l3 20, l4 200, l5 100). R P R R (4 articulaciones)
l1 = 400; l2 = 300; l3 = 20; l4 = 200; l5 = 100;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha)
A01 = rotaZ(q1+90) * trans(0,0,l1)    * trans(l2,0,0) * rotaX(90);
A12 = rotaZ(0)     * trans(0,0,q2+l3) * trans(0,0,0)  * rotaX(0);
A23 = rotaZ(q3+90) * trans(0,0,0)     * trans(l4,0,0) * rotaX(90);
A34 = rotaZ(q4)    * trans(0,0,0)     * trans(l5,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};  T{6} = T{4};

posicionTCP = T{4}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));   % oficial: 1x3 en grados
% Muneca: en Home (20,300,500) = 200 por debajo del TCP siguiendo el ultimo brazo (x4)
puntoMunyeca = [posicionTCP - l4*T{4}(1:3,1); 1];
% Si robEval da 0 en la muneca, prueba esta otra (punto fijo del brazo de q3):
% puntoMunyeca = [T{3}(1:3,4) - l5*T{3}(1:3,1); 1];
end
