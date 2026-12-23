function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio3 (d1 300, d2 40, d3 200, d4 75). q2 es PRISMATICA.
d1 = 300; d2 = 40; d3 = 200; d4 = 75;
q = articulaciones;

% DH (theta, d, a, alpha)
A01 = rotaZ(q(1)+90) * trans(0,0,d1)      * trans(0,0,0) * rotaX(-90);
A12 = rotaZ(0)       * trans(0,0,q(2)+d2) * trans(0,0,0) * rotaX(0);
A23 = rotaZ(q(3))    * trans(0,0,0)       * trans(0,0,0) * rotaX(90);
A34 = rotaZ(q(4))    * trans(0,0,d3)      * trans(0,0,0) * rotaX(-90);
A45 = rotaZ(q(5))    * trans(0,0,0)       * trans(0,0,0) * rotaX(90);
A56 = rotaZ(q(6))    * trans(0,0,d4)      * trans(0,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));   % oficial: 1x3 en grados
puntoMuneca = [T{5}(1:3,4); 1];                   % centro de la muneca, 4x1
end
