function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Cartesiano (l1 30, l2 30, l3 30, l4 250). P P P R (4 articulaciones)
l1 = 30; l2 = 30; l3 = 30; l4 = 250;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha)
A01 = rotaZ(90)    * trans(0,0,q1+l1) * trans(0,0,0) * rotaX(90);
A12 = rotaZ(90)    * trans(0,0,q2+l2) * trans(0,0,0) * rotaX(90);
A23 = rotaZ(0)     * trans(0,0,q3+l3) * trans(0,0,0) * rotaX(180);
A34 = rotaZ(q4-90) * trans(0,0,l4)    * trans(0,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};  T{6} = T{4};

posicionTCP = T{4}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));   % oficial: 1x3 en grados
puntoMunyeca = [T{3}(1:3,4); 1];                  % donde empieza la herramienta de 250
end
