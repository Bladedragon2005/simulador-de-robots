function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
l1 = 400; l2 = 300; l3 = 200; l4 = 300;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha): [q1 l1 l2 180] [q2 0 l3 0] [0 q3 0 0] [q4 l4 0 0]
A01 = rotaZ(q1) * trans(0,0,l1) * trans(l2,0,0) * rotaX(180);
A12 = rotaZ(q2) * trans(0,0,0)  * trans(l3,0,0) * rotaX(0);
A23 = rotaZ(0)  * trans(0,0,q3) * trans(0,0,0)  * rotaX(0);
A34 = rotaZ(q4) * trans(0,0,l4) * trans(0,0,0)  * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};  T{6} = T{4};

posicionTCP = T{4}(1:3,4);                          % columna 3x1
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));     % oficial: 1x3 en grados
puntoMuneca = [T{4}(1:3,4) - l4 * T{4}(1:3,3); 1];  % 4x1 homogeneo (10/10 en v17)
end
