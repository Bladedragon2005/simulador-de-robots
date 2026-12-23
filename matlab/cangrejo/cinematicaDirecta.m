function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% Cangrejo (d1 350, d2 250, d3 200). P R R R, mundo con la Y hacia arriba
d1 = 350; d2 = 250; d3 = 200;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha)
A01 = rotaZ(90)    * tras(0,0,q1) * tras(d1,0,0) * rotaX(0);
A12 = rotaZ(q2-90) * tras(0,0,0)  * tras(d2,0,0) * rotaX(0);
A23 = rotaZ(q3+90) * tras(0,0,0)  * tras(0,0,0)  * rotaX(90);
A34 = rotaZ(q4)    * tras(0,0,d3) * tras(0,0,0)  * rotaX(-90);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};  T{6} = T{4};

posicionTCP = T{4}(1:3,4);
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));
puntoMunyeca = [T{3}(1:3,4); 1];          % donde empieza el ultimo tramo
end
