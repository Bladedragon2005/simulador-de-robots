function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% Koala (d1 350, d2 250, d3 200, d4 100). P R R R R R, ascensor con brazo horizontal y muneca
d1 = 350; d2 = 250; d3 = 200; d4 = 100;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);
q4 = articulaciones(4); q5 = articulaciones(5); q6 = articulaciones(6);

% DH (theta, d, a, alpha)
A01 = rotaZ(0)     * tras(0,0,q1+d1) * tras(0,0,0)  * rotaX(0);
A12 = rotaZ(q2)    * tras(0,0,0)     * tras(d2,0,0) * rotaX(0);
A23 = rotaZ(q3+90) * tras(0,0,0)     * tras(0,0,0)  * rotaX(90);
A34 = rotaZ(q4)    * tras(0,0,d3)    * tras(0,0,0)  * rotaX(-90);
A45 = rotaZ(q5)    * tras(0,0,0)     * tras(0,0,0)  * rotaX(90);
A56 = rotaZ(q6)    * tras(0,0,d4)    * tras(0,0,0)  * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));
puntoMunyeca = [T{5}(1:3,4); 1];          % centro de la muneca
end
