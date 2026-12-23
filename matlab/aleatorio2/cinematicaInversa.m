function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio2. Desacoplo: posicion de la muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 400; d2 = 300; d3 = 200; d4 = 100;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo d4 por el eje z de la herramienta
pw = p - d4*R(:,3);
w  = pw - [0;0;d1];               % vector hombro -> muneca

% 2) q3: |w|^2 = (d2 + d3*s3)^2 + (d3*c3)^2
s3 = (dot(w,w) - d2^2 - d3^2) / (2*d2*d3);
s3 = max(-1, min(1, s3));
c3 = sqrt(1 - s3^2);              % codo "positivo" (en Home c3 = 1)
q3 = atan2d(s3, c3);

% 3) q2 y q1: w = A*x2 + B*y2,  A = d2 + d3*s3,  B = -d3*c3
A  = d2 + d3*s3;
B  = -d3*c3;
Ac2 = sqrt(max(0, w(1)^2 + w(2)^2 - B^2));   % parte horizontal del brazo
q2 = atan2d(w(3), Ac2);
q1 = atan2d(w(2), w(1)) - atan2d(-B, Ac2);

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
r = T{3}(1:3,1:3)' * R;
if hypot(r(1,3), r(2,3)) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(r(2,1), r(1,1));
else
    q5 = atan2d(hypot(r(1,3), r(2,3)), r(3,3));
    q4 = atan2d(r(2,3), r(1,3));
    q6 = atan2d(r(3,2), -r(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
