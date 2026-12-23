function T = rotaY(a)
% Giro de a grados alrededor del eje Y, en matriz 4x4
c = cosd(a); s = sind(a);
T = [c 0 s 0; 0 1 0 0; -s 0 c 0; 0 0 0 1];
end
