function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio3. Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 300; d2 = 40; d3 = 200; d4 = 75;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo d4 por el eje z de la herramienta
pw = p - d4*R(:,3);
w  = pw - [0;0;d1];               % vector desde (0,0,300) hasta la muneca

% 2) q3: la altura de la muneca solo depende de q3 -> w(3) = d3*cos(q3)
c3 = max(-1, min(1, w(3)/d3));
s3 = sqrt(1 - c3^2);
q3 = atan2d(s3, c3);

% 3) q2 y q1: en horizontal, w = L*(-c1,-s1) + h*(-s1,c1), con L = q2+d2, h = d3*s3
h  = d3*s3;
L  = sqrt(max(0, w(1)^2 + w(2)^2 - h^2));
q2 = L - d2;
q1 = atan2d(w(2), w(1)) - atan2d(h, -L);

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
