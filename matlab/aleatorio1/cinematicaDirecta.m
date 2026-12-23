function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio1 (d1 400, d2 300, d3 200). 3 articulaciones de revolucion.
d1 = 400; d2 = 300; d3 = 200;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);

% DH (theta, d, a, alpha): [q1 d1 0 90] [q2 0 d2 90] [q3 0 d3 0]
A01 = rotaZ(q1) * trans(0,0,d1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q2) * trans(0,0,0)  * trans(d2,0,0) * rotaX(90);
A23 = rotaZ(q3) * trans(0,0,0)  * trans(d3,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3};  T{5} = T{3};  T{6} = T{3};

posicionTCP = T{3}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{3}(1:3,1:3));   % oficial: 1x3 en grados
puntoMuneca = [posicionTCP; 1];                   % sin herramienta: muneca = TCP
end
